import {
  FF9_COMPLETION_BY_ROUTE,
  FF9_COMPLETION_COMMON,
  type Ff9CompletionSet,
} from '../data/ff9Completion.generated.ts';
import type { GuideCatalogEntry, GuideSchemaType } from '../data/guides';

export interface ParsedGuideProgress {
  checkedCount: number;
  updatedAt: number | null;
  profileName?: string;
  totalTrackables?: number;
}

export type HubProgressSource = 'cloud' | 'local' | 'none';
export type HubProgressStatus = 'completed' | 'in-progress' | 'not-started';

export interface ReconciledGuideProgress {
  checkedCount: number;
  totalTrackables: number;
  percent: number;
  source: HubProgressSource;
  status: HubProgressStatus;
  updatedAt: number | null;
  profileName?: string;
}

export type CompanionPlaystyle = 'story' | 'platinum' | '100%';

export interface CompanionTelemetry {
  playstyle: CompanionPlaystyle | null;
  focusMode: boolean;
  currentLabel: string | null;
  nextCutoff: string | null;
  updatedAt: number | null;
}

export interface StorageLike {
  getItem(key: string): string | null;
}

const COMPANION_KEY_PREFIX = 'ff-guides:companion:';
const MAX_COMPANION_TEXT_LENGTH = 120;
const FF9_LOCAL_OWNER_KEY = 'FFIX-Guide.localOwnerUid';

const FORBIDDEN_KEYS: Record<string, boolean> = {
  ['__proto__']: true,
  constructor: true,
  prototype: true,
  tostring: true,
  valueof: true,
  hasownproperty: true,
  isprototypeof: true,
  propertyisenumerable: true,
  tolocalestring: true,
  __definegetter__: true,
  __definesetter__: true,
  __lookupgetter__: true,
  __lookupsetter__: true,
};

const DUNDER_KEY_PATTERN = /^__.*__$/;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function ownProp(record: Record<string, unknown>, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

function isSafeProgressKey(key: string): boolean {
  if (key.length === 0 || key.length > 200) return false;
  if (DUNDER_KEY_PATTERN.test(key)) return false;
  return !Object.prototype.hasOwnProperty.call(FORBIDDEN_KEYS, key.toLowerCase());
}

function isExcludedOptionalKey(slug: string | undefined, key: string): boolean {
  if (slug === 'ff1') {
    return key.startsWith('spell-opt-');
  }
  if (slug === 'ff7') {
    return key.startsWith('legacy-ach-');
  }
  if (slug === 'ff13-2') {
    return (
      key === 'ach-master-of-time' ||
      key.startsWith('bestiary-dlc-') ||
      key.startsWith('dlc-') ||
      key.startsWith('adorn-')
    );
  }
  return false;
}

function countTrueEntries(map: unknown, slug?: string): number {
  if (!isPlainRecord(map)) return 0;
  let count = 0;
  for (const key of Object.keys(map)) {
    if (!isSafeProgressKey(key)) continue;
    if (isExcludedOptionalKey(slug, key)) continue;
    if (ownProp(map, key) === true) {
      count += 1;
    }
  }
  return count;
}

export function extractTimestampMs(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return value;
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    if ('toMillis' in value && typeof value.toMillis === 'function') {
      try {
        const ms: unknown = value.toMillis();
        if (typeof ms === 'number' && Number.isFinite(ms) && ms > 0) {
          return ms;
        }
      } catch {
        return null;
      }
    }
    if ('seconds' in value && typeof value.seconds === 'number' && Number.isFinite(value.seconds) && value.seconds > 0) {
      const nanos = 'nanoseconds' in value ? value.nanoseconds : undefined;
      const nanoMs =
        typeof nanos === 'number' && Number.isFinite(nanos) && nanos >= 0
          ? Math.floor(nanos / 1_000_000)
          : 0;
      return value.seconds * 1000 + nanoMs;
    }
  }
  return null;
}

function countFf9CompletionSlots(
  completion: Ff9CompletionSet,
  isComplete: (key: string) => boolean,
): number {
  let count = 0;
  for (const key of completion.keys) {
    if (isComplete(key)) count += 1;
  }
  for (const { id, anyOf, threshold } of completion.groups) {
    if (isComplete(id) || anyOf?.some(isComplete)) {
      count += 1;
    } else if (threshold && threshold.minimum > 0) {
      let completed = 0;
      for (const key of threshold.keys) {
        if (isComplete(key) && ++completed >= threshold.minimum) {
          count += 1;
          break;
        }
      }
    }
  }
  return count;
}

function parseFf9Progress(rawData: Record<string, unknown>): ParsedGuideProgress | null {
  const nestedLibrary = ownProp(rawData, 'library');
  const library = isPlainRecord(nestedLibrary) ? nestedLibrary : rawData;
  const profiles = ownProp(library, 'profiles');
  const selectedId = ownProp(library, 'selectedProfileId');
  let activeProfile: Record<string, unknown> | undefined;
  if (Array.isArray(profiles)) {
    for (const profile of profiles) {
      if (!isPlainRecord(profile)) continue;
      activeProfile ??= profile;
      if (typeof selectedId === 'string' && ownProp(profile, 'id') === selectedId) {
        activeProfile = profile;
        break;
      }
    }
  }

  const profile = activeProfile ?? library;
  const rawMarks = ownProp(profile, 'marks');
  const storedMarks = isPlainRecord(rawMarks) ? rawMarks : ownProp(profile, 'checked');
  const marks = isPlainRecord(storedMarks) ? storedMarks : null;
  if (!activeProfile && !marks) return null;

  // Use the exact slots generated from FFIX-Guide's getTrue100TrackableGroups.
  // The catalog's FFIX total is the Standard route; saves can select another total.
  const route = ownProp(profile, 'route');
  const routeCompletion = FF9_COMPLETION_BY_ROUTE[
    route === 'excalibur-ii' || route === 'advanced-perfect' ? route : 'standard'
  ];
  const totalTrackables = FF9_COMPLETION_COMMON.keys.length + FF9_COMPLETION_COMMON.groups.length
    + routeCompletion.keys.length + routeCompletion.groups.length;
  let checkedCount = 0;
  let latest = extractTimestampMs(ownProp(rawData, 'updatedAt'));
  if (profile !== rawData) {
    const profileUpdatedAt = extractTimestampMs(ownProp(profile, 'updatedAt'));
    if (profileUpdatedAt !== null && (latest === null || profileUpdatedAt > latest)) {
      latest = profileUpdatedAt;
    }
  }

  if (marks) {
    const isComplete = (key: string) => {
      const mark = ownProp(marks, key);
      return mark === true || (isPlainRecord(mark) && ownProp(mark, 'complete') === true);
    };
    checkedCount = countFf9CompletionSlots(FF9_COMPLETION_COMMON, isComplete)
      + countFf9CompletionSlots(routeCompletion, isComplete);

    // Non-counting marks still reflect when the player last worked on this save.
    for (const key in marks) {
      if (!isSafeProgressKey(key)) continue;
      const mark = ownProp(marks, key);
      if (!isPlainRecord(mark) || ownProp(mark, 'complete') !== true) continue;
      const markUpdatedAt = extractTimestampMs(ownProp(mark, 'updatedAt'));
      if (markUpdatedAt !== null && (latest === null || markUpdatedAt > latest)) {
        latest = markUpdatedAt;
      }
    }
  }

  const rawName = ownProp(profile, 'name');
  const profileName = typeof rawName === 'string' ? rawName.trim().slice(0, 40) : '';
  const result = { checkedCount, totalTrackables, updatedAt: latest };
  return profileName ? { ...result, profileName } : result;
}

/**
 * Pure, read-only parser for all 5 persisted guide progress schemas
 * (`v2-checked`, `ff8`, `ff9`, `ffta`, `ffta2`).
 * Never throws on malformed, null, or prototype-polluting inputs.
 */
export function extractCheckedCount(
  schemaType: GuideSchemaType,
  rawData: unknown,
  slug?: string,
): ParsedGuideProgress {
  const empty: ParsedGuideProgress = { checkedCount: 0, updatedAt: null };
  if (!isPlainRecord(rawData)) return empty;
  if (schemaType === 'ff9') return parseFf9Progress(rawData) ?? empty;

  const updatedAt = extractTimestampMs(ownProp(rawData, 'updatedAt'));

  switch (schemaType) {
    case 'v2-checked': {
      const checked = ownProp(rawData, 'checked');
      if (isPlainRecord(checked)) {
        return { checkedCount: countTrueEntries(checked, slug), updatedAt };
      }
      return empty;
    }

    case 'ff8': {
      const state = ownProp(rawData, 'state');
      if (isPlainRecord(state)) {
        const stateCompleted = ownProp(state, 'completedItems');
        if (isPlainRecord(stateCompleted)) {
          return { checkedCount: countTrueEntries(stateCompleted), updatedAt };
        }
        const stateChecked = ownProp(state, 'checked');
        if (isPlainRecord(stateChecked)) {
          return { checkedCount: countTrueEntries(stateChecked), updatedAt };
        }
      }
      const directCompleted = ownProp(rawData, 'completedItems');
      if (isPlainRecord(directCompleted)) {
        return { checkedCount: countTrueEntries(directCompleted), updatedAt };
      }
      const directChecked = ownProp(rawData, 'checked');
      if (isPlainRecord(directChecked)) {
        return { checkedCount: countTrueEntries(directChecked), updatedAt };
      }
      return empty;
    }

    case 'ffta':
    case 'ffta2': {
      // Firestore docs wrap `{ checked: Record<string, boolean>, guideSlug, schemaVersion, updatedAt }`;
      // localStorage stores the flat `Record<string, boolean>` map directly.
      const nestedChecked = ownProp(rawData, 'checked');
      if (isPlainRecord(nestedChecked)) {
        return { checkedCount: countTrueEntries(nestedChecked), updatedAt };
      }
      return { checkedCount: countTrueEntries(rawData), updatedAt };
    }
  }
}

function hasRecognizedPayload(schemaType: Exclude<GuideSchemaType, 'ff9'>, parsed: unknown): boolean {
  if (!isPlainRecord(parsed)) return false;
  switch (schemaType) {
    case 'v2-checked':
      return isPlainRecord(ownProp(parsed, 'checked'));
    case 'ff8': {
      const state = ownProp(parsed, 'state');
      return (
        (isPlainRecord(state) &&
          (isPlainRecord(ownProp(state, 'completedItems')) ||
            isPlainRecord(ownProp(state, 'checked')))) ||
        isPlainRecord(ownProp(parsed, 'completedItems')) ||
        isPlainRecord(ownProp(parsed, 'checked'))
      );
    }
    case 'ffta':
    case 'ffta2':
      return true;
  }
}

function isBetterProgress(
  candidate: ParsedGuideProgress,
  current: ParsedGuideProgress | null,
): boolean {
  if (!current) return true;
  if (candidate.checkedCount !== current.checkedCount) {
    return candidate.checkedCount > current.checkedCount;
  }
  const candTs = candidate.updatedAt ?? -1;
  const currTs = current.updatedAt ?? -1;
  return candTs > currTs;
}

function resolveReadOnlyStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readFf9LocalOwnerUid(store: StorageLike): string | null {
  try {
    const ownerUid = store.getItem(FF9_LOCAL_OWNER_KEY)?.trim();
    return ownerUid ? ownerUid : null;
  } catch {
    return null;
  }
}

function isForeignFf9Owner(store: StorageLike, uid: string | null): boolean {
  try {
    const ownerUid = store.getItem(FF9_LOCAL_OWNER_KEY)?.trim();
    return Boolean(ownerUid && ownerUid !== uid);
  } catch {
    // Don't expose an unscoped save if its ownership could not be checked.
    return true;
  }
}

function sanitizeCompanionText(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  let normalized = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    normalized += code <= 0x1f || code === 0x7f ? ' ' : value[i];
  }
  const cleaned = normalized.replace(/\s+/g, ' ').trim();
  if (cleaned.length === 0) return null;
  return cleaned.slice(0, MAX_COMPANION_TEXT_LENGTH);
}

function parseCompanionPlaystyle(value: unknown): CompanionPlaystyle | null {
  if (value === 'story' || value === 'platinum' || value === '100%') {
    return value;
  }
  return null;
}

/**
 * Strictly read-only localStorage reader for a guide's local companion telemetry
 * (`ff-guides:companion:<slug>`). Never writes to localStorage, strips unsafe keys,
 * ignores malformed JSON, and sanitizes text lengths.
 */
export function readCompanionTelemetry(
  slug: string,
  storage?: StorageLike | null,
  uid: string | null = null,
): CompanionTelemetry | null {
  if (typeof slug !== 'string') return null;
  const cleanSlug = slug.trim();
  if (!isSafeProgressKey(cleanSlug)) return null;

  const store = resolveReadOnlyStorage(storage);
  if (!store) return null;
  const cleanUid = (typeof uid === 'string' ? uid.trim() : '') || null;
  if (cleanSlug === 'ff9' && isForeignFf9Owner(store, cleanUid)) return null;

  let rawText: string | null = null;
  try {
    rawText = store.getItem(`${COMPANION_KEY_PREFIX}${cleanSlug}`);
  } catch {
    return null;
  }
  if (typeof rawText !== 'string' || rawText.trim().length === 0) return null;

  let parsed: unknown = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return null;
  }
  if (!isPlainRecord(parsed)) return null;

  const playstyle = parseCompanionPlaystyle(ownProp(parsed, 'playstyle'));
  const rawFocusMode = ownProp(parsed, 'focusMode');
  const hasFocusMode = typeof rawFocusMode === 'boolean';
  const focusMode = rawFocusMode === true;
  const currentLabel = sanitizeCompanionText(ownProp(parsed, 'currentLabel'));
  const nextCutoff = sanitizeCompanionText(ownProp(parsed, 'nextCutoff'));
  const updatedAt = extractTimestampMs(ownProp(parsed, 'updatedAt'));

  if (
    playstyle === null &&
    !hasFocusMode &&
    currentLabel === null &&
    nextCutoff === null &&
    updatedAt === null
  ) {
    return null;
  }

  return {
    playstyle,
    focusMode,
    currentLabel,
    nextCutoff,
    updatedAt,
  };
}

/**
 * Strictly read-only localStorage reader for a single guide.
 * Checks UID-scoped keys (`:uid:<uid>` and `:user:<uid>`), `:guest`, and bare base keys,
 * picking the richest valid state cleanly without ever writing to localStorage.
 */
export function readLocalGuideProgress(
  guide: Pick<GuideCatalogEntry, 'schemaType' | 'localStorageKeys'> & { slug?: string },
  uid: string | null = null,
  storage?: StorageLike | null,
): ParsedGuideProgress | null {
  const store = resolveReadOnlyStorage(storage);

  if (!store) return null;

  const cleanUid = typeof uid === 'string' && uid.trim().length > 0 ? uid.trim() : null;
  const uidCandidates: string[] = [];
  const guestCandidates: string[] = [];
  const bareCandidates: string[] = [];

  if (cleanUid && guide.schemaType === 'ff9') {
    uidCandidates.push(`FFIX-Guide.pending.v1.${cleanUid}`);
  }
  for (const baseKey of guide.localStorageKeys) {
    if (cleanUid) {
      uidCandidates.push(`${baseKey}:uid:${cleanUid}`, `${baseKey}:user:${cleanUid}`);
    }
    guestCandidates.push(`${baseKey}:guest`);
    bareCandidates.push(baseKey);
  }

  const readCandidates = (keys: readonly string[]): ParsedGuideProgress | null => {
    let best: ParsedGuideProgress | null = null;
    for (const key of keys) {
      let rawText: string | null = null;
      try {
        rawText = store.getItem(key);
      } catch {
        continue;
      }
      if (typeof rawText !== 'string' || rawText.trim().length === 0) continue;
      let parsed: unknown = null;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        continue;
      }
      const schemaType = guide.schemaType;
      const extracted = schemaType === 'ff9'
        ? (isPlainRecord(parsed) ? parseFf9Progress(parsed) : null)
        : (hasRecognizedPayload(schemaType, parsed) ? extractCheckedCount(schemaType, parsed, guide.slug) : null);
      if (extracted && isBetterProgress(extracted, best)) {
        best = extracted;
      }
    }
    return best;
  };

  const isForeignSingleKeyOwner = (): boolean => {
    if (guide.schemaType === 'ff9') return isForeignFf9Owner(store, cleanUid);
    if (!cleanUid) return false;
    const ownerKeys: readonly string[] =
      guide.schemaType === 'ffta2'
        ? ['ffta2Guide.syncBaseline.v1']
        : guide.schemaType === 'ffta'
          ? ['fftaProgress.syncBaseline.v1', 'fftaProgress.syncBaseline']
          : guide.schemaType === 'ff8'
            ? ['ffviii-tracker-local-provenance-v1', 'ffviii-tracker-sync-baselines-v1']
            : [];
    for (const key of ownerKeys) {
      let raw: string | null = null;
      try {
        raw = store.getItem(key);
      } catch {
        continue;
      }
      if (!raw) continue;
      try {
        const parsed: unknown = JSON.parse(raw);
        if (isPlainRecord(parsed)) {
          const nestedProv = ownProp(parsed, 'localProvenance');
          const provRecord = isPlainRecord(nestedProv) ? nestedProv : parsed;
          const ownerUid =
            typeof provRecord.uid === 'string' && provRecord.uid.trim().length > 0
              ? provRecord.uid.trim()
              : typeof provRecord.ownerUid === 'string' && provRecord.ownerUid.trim().length > 0
                ? provRecord.ownerUid.trim()
                : null;
          if (ownerUid && ownerUid !== cleanUid) {
            return true;
          }
        }
      } catch {
        continue;
      }
    }
    return false;
  };

  const foreignBareOwner = isForeignSingleKeyOwner();
  const ff9OwnerUid = guide.schemaType === 'ff9' ? readFf9LocalOwnerUid(store) : null;
  if (cleanUid && guide.schemaType === 'ff9' && ff9OwnerUid === cleanUid) {
    uidCandidates.push(...bareCandidates);
  }
  const bestUid = cleanUid ? readCandidates(uidCandidates) : null;
  if (cleanUid && guide.schemaType === 'ff9' && bestUid) {
    return bestUid;
  }
  const fallbackKeys = foreignBareOwner ? guestCandidates : [...guestCandidates, ...bareCandidates];
  const bestFallback = readCandidates(fallbackKeys);

  // Prefer a signed-in user's own scoped record whenever it has progress,
  // or when fallback has no additional progress.
  if (bestUid && (bestUid.checkedCount > 0 || !bestFallback || bestFallback.checkedCount === 0)) {
    return bestUid;
  }
  if (bestFallback && (!bestUid || isBetterProgress(bestFallback, bestUid))) {
    return bestFallback;
  }
  return bestUid ?? bestFallback;
}

export function clampPercent(checkedCount: number, totalTrackables: number): number {
  const safeTotal = Number.isFinite(totalTrackables) ? Math.max(0, Math.floor(totalTrackables)) : 0;
  const safeChecked = Number.isFinite(checkedCount) ? Math.max(0, Math.floor(checkedCount)) : 0;
  if (safeTotal <= 0 || safeChecked <= 0) return 0;
  if (safeChecked >= safeTotal) return 100;
  const raw = Math.round((safeChecked / safeTotal) * 100);
  return Math.min(99, Math.max(1, raw));
}

export function reconcileHubDisplay(
  local: ParsedGuideProgress | null,
  cloud: ParsedGuideProgress | null,
  totalTrackables: number,
): ReconciledGuideProgress {
  let chosen: ParsedGuideProgress | null = null;
  let source: HubProgressSource = 'none';

  if (cloud && local) {
    const cloudIsNewer =
      cloud.updatedAt !== null && local.updatedAt !== null && cloud.updatedAt > local.updatedAt;
    if (cloud.checkedCount >= local.checkedCount || cloudIsNewer) {
      chosen = cloud;
      source = 'cloud';
    } else {
      chosen = local;
      source = 'local';
    }
  } else if (cloud) {
    chosen = cloud;
    source = 'cloud';
  } else if (local && local.checkedCount > 0) {
    chosen = local;
    source = 'local';
  } else {
    chosen = null;
    source = 'none';
  }

  const selectedTotal = (chosen ?? local)?.totalTrackables ?? totalTrackables;
  const safeTotal = Number.isFinite(selectedTotal) ? Math.max(0, Math.floor(selectedTotal)) : 0;
  const rawCheckedCount = chosen ? Math.max(0, Math.floor(chosen.checkedCount)) : 0;
  const checkedCount = safeTotal > 0 ? Math.min(rawCheckedCount, safeTotal) : rawCheckedCount;
  const percent = clampPercent(checkedCount, safeTotal);
  const status: HubProgressStatus =
    checkedCount <= 0
      ? 'not-started'
      : safeTotal > 0 && checkedCount >= safeTotal
        ? 'completed'
        : 'in-progress';

  const result: ReconciledGuideProgress = {
    checkedCount,
    totalTrackables: safeTotal,
    percent,
    source,
    status,
    updatedAt: chosen?.updatedAt ?? null,
  };

  if (chosen?.profileName) {
    result.profileName = chosen.profileName;
  }

  return result;
}
