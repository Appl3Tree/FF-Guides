import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Compass,
  HardDrive,
  Moon,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  UserCheck,
  UserRound,
  X,
} from 'lucide-react';
import {
  GUIDES,
  SERIES_ORDER,
  type GuideCatalogEntry,
  type GuideSeries,
  type GuideSlug,
} from './data/guides';
import {
  firebaseEnabled,
  formatFirebaseAuthError,
  loadFirebaseServices,
  readAllCloudGuideProgress,
  SUITE_SSO_KEY,
  type FirebaseUser,
} from './lib/firebase';
import {
  readCompanionTelemetry,
  readLocalGuideProgress,
  reconcileHubDisplay,
  type CompanionPlaystyle,
  type CompanionTelemetry,
  type ParsedGuideProgress,
  type ReconciledGuideProgress,
} from './lib/progressReaders';
import { AnthologyEmblem, AnthologySealMark, FfMenuCursor } from './components/ui/AnthologyEmblem';
import { GameCardCrest } from './components/ui/GameCardCrests';
import { AuthModal } from './components/AuthModal';

type SeriesFilter = 'All' | GuideSeries;
type StatusFilter = 'all' | 'in-progress' | 'not-started' | 'completed';
type SortMode = 'series' | 'progress' | 'year';
type HubTheme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'ffGuidesHub.theme';
const SERIES_TABS: readonly SeriesFilter[] = ['All', ...SERIES_ORDER];
const STATUS_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'not-started', label: 'Not Started' },
  { value: 'completed', label: '100%' },
];

const SERIES_RANK: Record<GuideSeries, number> = {
  'Pixel Remaster': 0,
  'FFVII Compilation': 1,
  Mainline: 2,
  'FFXIII Trilogy': 3,
  'Ivalice Tactics': 4,
  'Spin-Offs': 5,
};

function readAllLocalProgress(
  uid: string | null,
): Record<GuideSlug, ParsedGuideProgress | null> {
  const entries = GUIDES.map(
    (guide) => [guide.slug, readLocalGuideProgress(guide, uid)] as const,
  );
  return Object.fromEntries(entries) as Record<GuideSlug, ParsedGuideProgress | null>;
}

function readAllCompanionTelemetry(
  uid: string | null,
): Record<GuideSlug, CompanionTelemetry | null> {
  const entries = GUIDES.map(
    (guide) => [guide.slug, readCompanionTelemetry(guide.slug, undefined, uid)] as const,
  );
  return Object.fromEntries(entries) as Record<GuideSlug, CompanionTelemetry | null>;
}

function seriesTabId(series: SeriesFilter): string {
  return `series-tab-${series.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function SourcePill({
  source,
  status,
}: {
  source: ReconciledGuideProgress['source'];
  status: ReconciledGuideProgress['status'];
}) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/45 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-950/45 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{source === 'cloud' ? '100% · Cloud' : '100% · Local'}</span>
      </span>
    );
  }
  if (source === 'cloud') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-900 dark:border-sky-400/35 dark:bg-sky-950/45 dark:text-sky-200">
        <Cloud className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Cloud Synced</span>
      </span>
    );
  }
  if (source === 'local') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#c7b58d] bg-[#f4eee0] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6e4f12] dark:border-[#d4af5f]/40 dark:bg-[#d4af5f]/10 dark:text-[#e6c57a]">
        <HardDrive className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Local Save</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-[#dfd2b5] bg-[#f8f4ea] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#5a6477] dark:border-slate-700/80 dark:bg-[#0a0f1c] dark:text-slate-400">
      Ready
    </span>
  );
}

const PLAYSTYLE_META: Record<
  CompanionPlaystyle,
  { label: string; className: string }
> = {
  story: {
    label: 'Story / Casual',
    className:
      'border-teal-600/40 bg-teal-50 text-teal-900 dark:border-teal-400/35 dark:bg-teal-950/45 dark:text-teal-200',
  },
  platinum: {
    label: 'Platinum',
    className:
      'border-indigo-500/40 bg-indigo-50 text-indigo-900 dark:border-indigo-400/35 dark:bg-indigo-950/45 dark:text-indigo-200',
  },
  '100%': {
    label: 'True 100%',
    className:
      'border-[#b48b3e]/55 bg-[#f7efe0] text-[#6e4f12] dark:border-[#d4af5f]/45 dark:bg-[#d4af5f]/15 dark:text-[#ebd08c]',
  },
};

function PlaystyleBadge({ mode }: { mode: CompanionPlaystyle }) {
  const meta = PLAYSTYLE_META[mode];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}

function CompanionTelemetryStrip({ companion }: { companion: CompanionTelemetry | null }) {
  if (!companion || (!companion.currentLabel && !companion.nextCutoff)) {
    return null;
  }

  return (
    <div className="mt-3.5 space-y-1.5 rounded-xl border border-[#e3d7be] bg-[#faf6ec]/90 px-3 py-2 text-[11px] dark:border-slate-800/90 dark:bg-[#090e1a]/85">
      {companion.currentLabel && (
        <p className="flex items-center gap-1.5 text-[#2d3748] dark:text-slate-200">
          <Compass
            className="h-3.5 w-3.5 shrink-0 text-[#8c661c] dark:text-[#d4af5f]"
            aria-hidden="true"
          />
          <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#5a6477] dark:text-slate-400">
            Currently on:
          </span>
          <span className="truncate font-medium" title={companion.currentLabel}>
            {companion.currentLabel}
          </span>
        </p>
      )}
      {companion.nextCutoff && (
        <p className="flex items-center gap-1.5 text-amber-950 dark:text-amber-200">
          <AlertTriangle
            className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400"
            aria-hidden="true"
          />
          <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.06em] text-amber-800/90 dark:text-amber-300/80">
            Next Cutoff:
          </span>
          <span className="truncate font-medium" title={companion.nextCutoff}>
            {companion.nextCutoff}
          </span>
        </p>
      )}
    </div>
  );
}

interface GuideWithProgress {
  guide: GuideCatalogEntry;
  progress: ReconciledGuideProgress;
  companion: CompanionTelemetry | null;
  catalogIndex: number;
}

export default function App() {
  const [theme, setTheme] = useState<HubTheme>(() =>
    typeof document !== 'undefined' && !document.documentElement.classList.contains('dark')
      ? 'light'
      : 'dark',
  );
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(!firebaseEnabled);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [localBySlug, setLocalBySlug] = useState<
    Record<GuideSlug, ParsedGuideProgress | null>
  >(() => readAllLocalProgress(null));
  const [companionBySlug, setCompanionBySlug] = useState<
    Record<GuideSlug, CompanionTelemetry | null>
  >(() => readAllCompanionTelemetry(null));
  const [cloudBySlug, setCloudBySlug] = useState<
    Partial<Record<GuideSlug, ParsedGuideProgress | null>>
  >({});
  const [cloudLoading, setCloudLoading] = useState(false);
  const [cloudIssue, setCloudIssue] = useState<string | null>(null);

  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('series');
  const [searchQuery, setSearchQuery] = useState('');

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const tabButtonRefs = useRef<Partial<Record<SeriesFilter, HTMLButtonElement | null>>>({});
  const authGenRef = useRef(0);
  const uidRef = useRef<string | null>(null);

  // Sync theme to document root & hub-only storage key
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: HubTheme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  // Re-read local guide progress and companion details without modifying saves.
  const refreshLocalProgress = useCallback((uid: string | null) => {
    setLocalBySlug(readAllLocalProgress(uid));
    setCompanionBySlug(readAllCompanionTelemetry(uid));
  }, []);

  // Read cloud progress for the guide catalog in parallel.
  const refreshCloudProgress = useCallback(async (uid: string, expectedGen: number) => {
    setCloudLoading(true);
    setCloudIssue(null);
    try {
      const summary = await readAllCloudGuideProgress(uid, GUIDES);
      if (authGenRef.current !== expectedGen) return;
      setCloudBySlug(summary.bySlug);
      if (summary.failedCount > 0) {
        setCloudIssue(
          `${summary.failedCount} cloud guide ${summary.failedCount === 1 ? 'record' : 'records'} could not be read; local browser progress remains visible.`,
        );
      }
    } catch {
      if (authGenRef.current !== expectedGen) return;
      setCloudIssue(
        'Could not reach Firestore right now. Local browser progress remains active.',
      );
    } finally {
      if (authGenRef.current === expectedGen) {
        setCloudLoading(false);
      }
    }
  }, []);

  // Lazy Firebase Auth observer
  useEffect(() => {
    if (!firebaseEnabled) return;
    let active = true;
    let unsubscribe: (() => void) | null = null;

    const handleAuthChange = (nextUser: FirebaseUser | null) => {
      if (!active) return;
      const gen = ++authGenRef.current;
      const nextUid = nextUser?.uid ?? null;
      if (uidRef.current !== nextUid) setCloudBySlug({});
      uidRef.current = nextUid;
      setUser(nextUser);
      setAuthReady(true);
      refreshLocalProgress(nextUid);

      if (nextUid) {
        void refreshCloudProgress(nextUid, gen);
      } else {
        setCloudIssue(null);
        setCloudLoading(false);
      }
    };

    loadFirebaseServices()
      .then((services) => {
        if (!active) return;
        if (services) {
          unsubscribe = services.onAuthStateChanged(services.auth, handleAuthChange);
        } else {
          handleAuthChange(null);
        }
      })
      .catch(() => handleAuthChange(null));

    return () => {
      active = false;
      authGenRef.current += 1;
      unsubscribe?.();
    };
  }, [refreshCloudProgress, refreshLocalProgress]);

  // Keep the dashboard up to date across guide tabs.
  useEffect(() => {
    const handleSuiteSso = (message: unknown) => {
      const uid = uidRef.current;
      // Firebase's shared persistence drives the auth observer. A suite signal is
      // only a refresh hint; it must never switch the account or read another UID.
      if (
        typeof message === 'object' && message !== null &&
        'uid' in message && message.uid === uid
      ) {
        refreshLocalProgress(uid);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === SUITE_SSO_KEY) {
        if (!event.newValue) return;
        try {
          handleSuiteSso(JSON.parse(event.newValue));
        } catch {
          // Ignore malformed suite notices.
        }
        return;
      }
      if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
        const nextTheme: HubTheme = event.newValue;
        setTheme(nextTheme);
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
        return;
      }
      refreshLocalProgress(uidRef.current);
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        refreshLocalProgress(uidRef.current);
      }
    };

    let suiteChannel: BroadcastChannel | undefined;
    try {
      suiteChannel = new BroadcastChannel(SUITE_SSO_KEY);
      suiteChannel.onmessage = (event) => handleSuiteSso(event.data);
    } catch {
      // Storage events and the Firebase auth observer still work without this channel.
    }

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      suiteChannel?.close();
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [refreshLocalProgress]);

  // Global Ctrl/Cmd+K focuses instant search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        if (authModalOpen) return;
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authModalOpen]);

  // Auth actions
  const handleSignInGoogle = useCallback(async () => {
    try {
      const services = await loadFirebaseServices();
      if (!services) throw new Error('Cloud sign-in is unavailable.');
      const { user } = await services.signInWithPopup(services.auth, services.googleProvider);
      return user;
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, 'Unable to sign in with Google.'));
    }
  }, []);

  const handleSignInEmail = useCallback(async (email: string, password: string) => {
    try {
      const services = await loadFirebaseServices();
      if (!services) throw new Error('Cloud sign-in is unavailable.');
      const { user } = await services.signInWithEmailAndPassword(services.auth, email, password);
      return user;
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, 'Unable to sign in with email and password.'));
    }
  }, []);

  const handleCreateAccount = useCallback(async (email: string, password: string) => {
    try {
      const services = await loadFirebaseServices();
      if (!services) throw new Error('Cloud sign-in is unavailable.');
      const { user } = await services.createUserWithEmailAndPassword(services.auth, email, password);
      return user;
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, 'Unable to create your account.'));
    }
  }, []);

  const handleResetPassword = useCallback(async (email: string) => {
    try {
      const services = await loadFirebaseServices();
      if (!services) throw new Error('Cloud sign-in is unavailable.');
      await services.sendPasswordResetEmail(services.auth, email);
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, 'Unable to send password reset email.'));
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      const services = await loadFirebaseServices();
      if (!services) return;
      await services.signOut(services.auth);
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, 'Unable to sign out right now.'));
    }
  }, []);

  const handleManualRefresh = useCallback(async () => {
    const activeUid = uidRef.current;
    refreshLocalProgress(activeUid);
    if (activeUid) {
      await refreshCloudProgress(activeUid, authGenRef.current);
    }
  }, [refreshCloudProgress, refreshLocalProgress]);

  // Reconcile local and cloud progress for each guide.
  const guidesWithProgress = useMemo<GuideWithProgress[]>(
    () =>
      GUIDES.map((guide, catalogIndex) => ({
        guide,
        catalogIndex,
        progress: reconcileHubDisplay(
          localBySlug[guide.slug] ?? null,
          user ? (cloudBySlug[guide.slug] ?? null) : null,
          guide.totalTrackables,
        ),
        companion: companionBySlug[guide.slug] ?? null,
      })),
    [localBySlug, companionBySlug, cloudBySlug, user],
  );

  // Suite telemetry metrics
  const telemetry = useMemo(() => {
    let started = 0;
    let completed = 0;
    let totalChecked = 0;
    let totalTrackables = 0;
    for (const { progress } of guidesWithProgress) {
      if (progress.checkedCount > 0) started += 1;
      if (progress.status === 'completed') completed += 1;
      totalChecked += progress.checkedCount;
      totalTrackables += progress.totalTrackables;
    }
    return { started, completed, totalChecked, totalTrackables };
  }, [guidesWithProgress]);

  // Series counts for tab badges
  const seriesCounts = useMemo(() => {
    const counts: Record<SeriesFilter, number> = {
      All: GUIDES.length,
      'Pixel Remaster': 0,
      'FFVII Compilation': 0,
      Mainline: 0,
      'FFXIII Trilogy': 0,
      'Ivalice Tactics': 0,
      'Spin-Offs': 0,
    };
    for (const guide of GUIDES) {
      counts[guide.series] += 1;
    }
    return counts;
  }, []);

  // Continue Playing Spotlight (top up to 3 active guides)
  const continueSpotlight = useMemo(() => {
    const active = guidesWithProgress.filter((item) => item.progress.checkedCount > 0);
    return [...active]
      .sort((a, b) => {
        const aDone = a.progress.status === 'completed' ? 1 : 0;
        const bDone = b.progress.status === 'completed' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        const aTs = a.progress.updatedAt ?? -1;
        const bTs = b.progress.updatedAt ?? -1;
        if (aTs !== bTs) return bTs - aTs;
        if (a.progress.percent !== b.progress.percent) {
          return b.progress.percent - a.progress.percent;
        }
        return b.progress.checkedCount - a.progress.checkedCount;
      })
      .slice(0, 3);
  }, [guidesWithProgress]);

  // Filtered & sorted catalog
  const visibleGuides = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = guidesWithProgress.filter(({ guide, progress }) => {
      if (seriesFilter !== 'All' && guide.series !== seriesFilter) return false;
      if (statusFilter !== 'all' && progress.status !== statusFilter) return false;
      if (query.length > 0) {
        const haystack = [
          guide.title,
          guide.subtitle,
          guide.series,
          guide.platforms,
          guide.releaseYear,
          guide.slug,
          guide.repo,
          ...guide.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'progress') {
        if (b.progress.percent !== a.progress.percent) {
          return b.progress.percent - a.progress.percent;
        }
        if (b.progress.checkedCount !== a.progress.checkedCount) {
          return b.progress.checkedCount - a.progress.checkedCount;
        }
        return a.catalogIndex - b.catalogIndex;
      }
      if (sortMode === 'year') {
        if (b.guide.releaseSortYear !== a.guide.releaseSortYear) {
          return b.guide.releaseSortYear - a.guide.releaseSortYear;
        }
        return a.catalogIndex - b.catalogIndex;
      }
      const rankDiff = SERIES_RANK[a.guide.series] - SERIES_RANK[b.guide.series];
      return rankDiff !== 0 ? rankDiff : a.catalogIndex - b.catalogIndex;
    });
  }, [guidesWithProgress, searchQuery, seriesFilter, sortMode, statusFilter]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % SERIES_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + SERIES_TABS.length) % SERIES_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SERIES_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextSeries = SERIES_TABS[nextIndex];
      setSeriesFilter(nextSeries);
      tabButtonRefs.current[nextSeries]?.focus();
    }
  };

  const hasActiveFilters =
    seriesFilter !== 'All' || statusFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen">
      <a
        href="#archive-catalog-panel"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#8c661c] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#fffdf7] dark:focus:bg-[#d4af5f] dark:focus:text-[#070a12]"
      >
        Skip to guide catalog
      </a>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pt-5">
        {/* Open, Borderless Grand Anthology Title-Screen Header */}
        <header className="relative">
          {/* Top Archival Command Rail */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d7c8a6]/80 pb-3.5 dark:border-[#d4af5f]/20">
            <div className="flex items-center gap-2.5">
              <AnthologySealMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171e2b] dark:text-[#f5efe2]">
                  The Crystal Archive
                </p>
                <p className="font-mono text-[10.5px] tracking-[0.1em] text-[#5a6477] dark:text-slate-400">
                  {GUIDES.length} COMPENDIUMS · ONE SHARED ACCOUNT
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Alabaster Grand Library light theme' : 'Switch to Nocturnal Crystal Archive dark theme'}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c7b58d] bg-[#fffdf7]/90 px-3.5 py-2 text-xs font-semibold text-[#171e2b] transition-colors hover:border-[#8c661c] hover:bg-[#efe8d8] dark:border-slate-700/90 dark:bg-[#0c1322]/90 dark:text-slate-200 dark:hover:border-[#d4af5f]/60 dark:hover:text-white"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#d4af5f]" aria-hidden="true" />
                    <span>Alabaster Library</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#8c661c]" aria-hidden="true" />
                    <span>Crystal Archive</span>
                  </>
                )}
              </button>

              {user && (
                <button
                  type="button"
                  disabled={cloudLoading}
                  onClick={() => void handleManualRefresh()}
                  aria-label="Refresh cloud and local progress"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c7b58d] bg-[#fffdf7]/90 px-3.5 py-2 text-xs font-semibold text-[#171e2b] transition-colors hover:border-[#8c661c] hover:bg-[#efe8d8] disabled:opacity-60 dark:border-slate-700/90 dark:bg-[#0c1322]/90 dark:text-slate-200 dark:hover:border-[#d4af5f]/60 dark:hover:text-white"
                >
                  <RefreshCw
                    className={cloudLoading ? 'h-4 w-4 animate-spin text-[#8c661c] dark:text-[#d4af5f]' : 'h-4 w-4 text-[#8c661c] dark:text-[#d4af5f]'}
                    aria-hidden="true"
                  />
                  <span>{cloudLoading ? 'Syncing…' : 'Refresh'}</span>
                </button>
              )}

              {firebaseEnabled ? (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className={
                    user
                      ? 'inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-400/40 dark:bg-emerald-950/45 dark:text-emerald-200 dark:hover:bg-emerald-950/75'
                      : 'inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8c661c] px-4 py-2 text-xs font-semibold text-[#fffdf7] transition-colors hover:bg-[#755314] dark:bg-[#d4af5f] dark:text-[#070a12] dark:hover:bg-[#e2bf75]'
                  }
                >
                  {user ? (
                    <>
                      <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="max-w-[10rem] truncate">
                        {user.email || user.displayName || 'Guide Account'}
                      </span>
                    </>
                  ) : (
                    <>
                      <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{authReady ? 'Sign In' : 'Checking account…'}</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfd2b5] bg-[#fffdf7]/85 px-3.5 py-2 font-mono text-xs text-[#434e61] dark:border-slate-700/80 dark:bg-[#0c1322]/85 dark:text-slate-300">
                  <HardDrive className="h-3.5 w-3.5 text-[#8c661c] dark:text-[#d4af5f]" aria-hidden="true" />
                  <span>Local Archive</span>
                </span>
              )}
            </div>
          </div>

          {/* Open Borderless Prelude Crystal & Celestial Astrolabe Title Lockup */}
          <AnthologyEmblem guideCount={GUIDES.length} />

          <div className="archive-ornament-rule mt-1" aria-hidden="true">
            <span className="h-2 w-2 rotate-45 border border-[#1d4ed8]/70 bg-[#d4af5f]/35 dark:border-[#7dd3fc]/80 dark:bg-[#38bdf8]/35" />
          </div>

          {/* Suite Telemetry Strip */}
          <section aria-label="Suite completion telemetry" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-[#dfd2b5] bg-[#fffdf7]/85 px-4 py-3 shadow-parchment dark:border-slate-800/90 dark:bg-[#0c1322]/90 dark:shadow-vault">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5a6477] dark:text-slate-400">
                Games Started
              </p>
              <p className="mt-1 font-mono text-xl font-medium text-[#171e2b] dark:text-[#f5efe2]">
                {telemetry.started}
                <span className="text-sm text-[#5a6477] dark:text-slate-400">
                  {' '}
                  / {GUIDES.length}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-[#dfd2b5] bg-[#fffdf7]/85 px-4 py-3 shadow-parchment dark:border-slate-800/90 dark:bg-[#0c1322]/90 dark:shadow-vault">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5a6477] dark:text-slate-400">
                100% Completed
              </p>
              <p className="mt-1 font-mono text-xl font-medium text-emerald-700 dark:text-emerald-300">
                {telemetry.completed}
                <span className="text-sm text-[#5a6477] dark:text-slate-400">
                  {' '}
                  / {GUIDES.length}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-[#dfd2b5] bg-[#fffdf7]/85 px-4 py-3 shadow-parchment dark:border-slate-800/90 dark:bg-[#0c1322]/90 dark:shadow-vault">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5a6477] dark:text-slate-400">
                Checkmarks Logged
              </p>
              <p className="mt-1 font-mono text-xl font-medium text-[#171e2b] dark:text-[#f5efe2]">
                {telemetry.totalChecked.toLocaleString()}
                <span className="ml-1.5 text-xs text-[#5a6477] dark:text-slate-400">
                  / {telemetry.totalTrackables.toLocaleString()}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-[#dfd2b5] bg-[#fffdf7]/85 px-4 py-3 shadow-parchment dark:border-slate-800/90 dark:bg-[#0c1322]/90 dark:shadow-vault">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5a6477] dark:text-slate-400">
                Data Source
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-sm font-medium text-[#171e2b] dark:text-[#f5efe2]">
                {user ? (
                  <>
                    <Cloud className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" aria-hidden="true" />
                    <span>{cloudLoading ? 'Reading cloud saves…' : 'Cloud and this browser'}</span>
                  </>
                ) : (
                  <>
                    <HardDrive className="h-4 w-4 shrink-0 text-[#8c661c] dark:text-[#d4af5f]" aria-hidden="true" />
                    <span>Local Browser</span>
                  </>
                )}
              </p>
            </div>
          </section>

          {cloudIssue && (
            <p
              role="status"
              className="mt-3 rounded-xl border border-amber-500/45 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-950 dark:border-amber-400/35 dark:bg-amber-950/35 dark:text-amber-200"
            >
              {cloudIssue}
            </p>
          )}
        </header>

        <main className="mt-7 space-y-7">
          {/* Continue Playing Spotlight */}
          {continueSpotlight.length > 0 && (
            <section
              aria-labelledby="continue-playing-heading"
              className="rounded-2xl border border-[#c7b58d] bg-[#fffdf7]/90 p-5 shadow-parchment dark:border-[#d4af5f]/35 dark:bg-[#0e1422]/90 dark:shadow-vault"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className="h-4 w-4 text-[#8c661c] dark:text-[#d4af5f]"
                    aria-hidden="true"
                  />
                  <h2
                    id="continue-playing-heading"
                    className="font-display text-base font-bold uppercase tracking-[0.12em] text-[#171e2b] dark:text-[#f5efe2]"
                  >
                    Continue Playing
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#5a6477] dark:text-slate-400">
                  Active saves detected ({telemetry.started})
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {continueSpotlight.map(({ guide, progress, companion }) => (
                  <div
                    key={guide.slug}
                    data-game={guide.slug}
                    className="archive-card flex flex-col justify-between p-4"
                  >
                    <div>
                      <div className="flex items-start gap-3">
                        <div className="game-crest-medallion-sm">
                          <GameCardCrest slug={guide.slug} className="h-9 w-9" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-sm font-bold leading-snug text-[#171e2b] dark:text-[#f5efe2]">
                            {guide.title}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <SourcePill source={progress.source} status={progress.status} />
                            {companion?.playstyle && (
                              <PlaystyleBadge mode={companion.playstyle} />
                            )}
                            {progress.profileName && (
                              <span className="truncate font-mono text-[11px] text-[#5a6477] dark:text-slate-400">
                                {progress.profileName}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <CompanionTelemetryStrip companion={companion} />
                    </div>

                    <div className="mt-3.5">
                      <div className="mb-1.5 flex items-baseline justify-between font-mono text-xs">
                        <span className="text-[#434e61] dark:text-slate-300">
                          {progress.checkedCount.toLocaleString()} /{' '}
                          {progress.totalTrackables.toLocaleString()}
                        </span>
                        <span className="font-semibold text-[#8c661c] dark:text-[#d4af5f]">
                          {progress.percent}%
                        </span>
                      </div>
                      <progress
                        className={
                          progress.status === 'completed'
                            ? 'archive-progress archive-progress-complete'
                            : 'archive-progress'
                        }
                        value={progress.percent}
                        max={100}
                        aria-label={`${guide.title} progress: ${progress.percent}%`}
                      />
                    </div>

                    <a
                      href={guide.url}
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#8c661c] px-3.5 py-2 text-xs font-semibold text-[#fffdf7] transition-colors hover:bg-[#755314] dark:bg-[#d4af5f] dark:text-[#070a12] dark:hover:bg-[#e2bf75]"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Filter & Search Toolbar */}
          <section
            aria-label="Filter and search guides"
            className="space-y-4 rounded-2xl border border-[#d7c8a6] bg-[#fffdf7]/90 p-4 shadow-parchment dark:border-slate-800/90 dark:bg-[#0e1422]/90 dark:shadow-vault sm:p-5"
          >
            {/* WAI-ARIA Series Tablist with Roving Tabindex */}
            <div
              role="tablist"
              aria-label="Filter guides by series"
              className="flex flex-wrap items-center gap-2"
            >
              {SERIES_TABS.map((series, index) => {
                const selected = seriesFilter === series;
                return (
                  <button
                    key={series}
                    ref={(node) => {
                      tabButtonRefs.current[series] = node;
                    }}
                    id={seriesTabId(series)}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="archive-catalog-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setSeriesFilter(series)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={
                      selected
                        ? 'inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#8c661c] bg-[#8c661c] px-3.5 py-2 text-xs font-semibold text-[#fffdf7] shadow-sm dark:border-[#d4af5f] dark:bg-[#d4af5f] dark:text-[#070a12]'
                        : 'inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfd2b5] bg-[#f6f2e8] px-3.5 py-2 text-xs font-medium text-[#3c4658] transition-colors hover:border-[#b48b3e] hover:text-[#171e2b] dark:border-slate-700/80 dark:bg-[#0a0f1c] dark:text-slate-300 dark:hover:border-[#d4af5f]/55 dark:hover:text-white'
                    }
                  >
                    {selected && <FfMenuCursor className="h-3 w-3 shrink-0" />}
                    <span>{series}</span>
                    <span
                      className={
                        selected
                          ? 'rounded-md bg-black/15 px-1.5 py-0.5 font-mono text-[11px] dark:bg-black/20'
                          : 'rounded-md bg-[#eae1cd] px-1.5 py-0.5 font-mono text-[11px] text-[#5a6477] dark:bg-slate-800 dark:text-slate-400'
                      }
                    >
                      {seriesCounts[series]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search, Status Chips & Sort */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280] dark:text-slate-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, platform, system, or collectible…"
                  aria-label="Search guides (Ctrl+K)"
                  className="min-h-11 w-full rounded-xl border border-[#c7b58d] bg-[#fffdf7] pl-10 pr-20 text-sm text-[#171e2b] placeholder:text-[#6e7787] focus:border-[#8c661c] dark:border-slate-700/90 dark:bg-[#0a0f1c] dark:text-[#f1ede4] dark:placeholder:text-slate-400 dark:focus:border-[#d4af5f]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#5a6477] hover:bg-[#efe8d8] hover:text-[#171e2b] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-[#d7c8a6] bg-[#f4eee0] px-1.5 py-0.5 font-mono text-[11px] text-[#5a6477] sm:inline-block dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    Ctrl+K
                  </kbd>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Filter by completion status"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#dfd2b5] bg-[#f6f2e8] p-1 dark:border-slate-700/80 dark:bg-[#0a0f1c]"
                >
                  {STATUS_OPTIONS.map(({ value, label }) => {
                    const active = statusFilter === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStatusFilter(value)}
                        className={
                          active
                            ? 'min-h-9 rounded-lg bg-[#fffdf7] px-3 text-xs font-semibold text-[#171e2b] shadow-sm dark:bg-[#19243d] dark:text-[#f5efe2]'
                            : 'min-h-9 rounded-lg px-3 text-xs font-medium text-[#5a6477] transition-colors hover:text-[#171e2b] dark:text-slate-400 dark:hover:text-slate-200'
                        }
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#434e61] dark:text-slate-300">
                  <span className="sr-only">Sort guides</span>
                  <select
                    aria-label="Sort guides"
                    value={sortMode}
                    onChange={(e) => {
                      const next = e.target.value;
                      if (next === 'series' || next === 'progress' || next === 'year') {
                        setSortMode(next);
                      }
                    }}
                    className="min-h-11 rounded-xl border border-[#c7b58d] bg-[#fffdf7] px-3 py-2 text-xs font-semibold text-[#171e2b] dark:border-slate-700/90 dark:bg-[#0a0f1c] dark:text-[#f1ede4]"
                  >
                    <option value="series">Sort: Series Order</option>
                    <option value="progress">Sort: Most Progress</option>
                    <option value="year">Sort: Release Year</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          {/* 14 Game Cards Grid */}
          <div
            role="tabpanel"
            id="archive-catalog-panel"
            aria-labelledby={seriesTabId(seriesFilter)}
            className="scroll-mt-6"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-[#5a6477] dark:text-slate-400">
                Showing {visibleGuides.length} of {GUIDES.length} compendiums
                {seriesFilter !== 'All' ? ` · ${seriesFilter}` : ''}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSeriesFilter('All');
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-[#8c661c] underline-offset-4 hover:underline dark:text-[#d4af5f]"
                >
                  Reset filters
                </button>
              )}
            </div>

            {visibleGuides.length === 0 ? (
              <div className="rounded-2xl border border-[#d7c8a6] bg-[#fffdf7] px-6 py-12 text-center shadow-parchment dark:border-slate-800 dark:bg-[#0e1422] dark:shadow-vault">
                <p className="font-display text-lg font-bold text-[#171e2b] dark:text-[#f5efe2]">
                  No guides match your current filter
                </p>
                <p className="mt-1.5 text-sm text-[#5a6477] dark:text-slate-400">
                  Clear the search query or switch series and completion filters to inspect all {GUIDES.length}
                  archives.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSeriesFilter('All');
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#8c661c] px-5 py-2 text-xs font-semibold text-[#fffdf7] transition-colors hover:bg-[#755314] dark:bg-[#d4af5f] dark:text-[#070a12] dark:hover:bg-[#e2bf75]"
                >
                  Show All {GUIDES.length} Guides
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleGuides.map(({ guide, progress, companion }) => (
                  <article
                    key={guide.slug}
                    data-game={guide.slug}
                    className="archive-card flex flex-col justify-between p-5"
                  >
                    <div>
                      {/* Card Header: Bespoke Per-Game Crest Medallion + Title-Screen Badge + Source Pill */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="game-crest-medallion">
                            <GameCardCrest slug={guide.slug} className="h-12 w-12" />
                          </div>
                          <div className="min-w-0">
                            <span className="game-edition-badge">
                              <span className="game-edition-dot" aria-hidden="true" />
                              <span className="truncate">{guide.editionTag}</span>
                            </span>
                            <p className="mt-1.5 font-mono text-[11px] text-[#5a6477] dark:text-slate-400">
                              {guide.series} · {guide.releaseYear}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <SourcePill source={progress.source} status={progress.status} />
                          {companion?.playstyle && (
                            <PlaystyleBadge mode={companion.playstyle} />
                          )}
                        </div>
                      </div>

                      {/* Title & Platforms */}
                      <div className="mt-4">
                        <h2 className="font-display text-lg font-bold leading-snug text-[#171e2b] dark:text-[#f5efe2]">
                          {guide.title}
                        </h2>
                        <p className="mt-0.5 text-xs font-medium text-[#434e61] dark:text-[#a9b4c8]">
                          {guide.subtitle}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] text-[#5a6477] dark:text-slate-400">
                          {guide.platforms}
                        </p>
                      </div>

                      {/* 3 Concise Factual Completion Highlights */}
                      <ul
                        aria-label={`${guide.title} key features`}
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {guide.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="rounded-lg border border-[#e3d7be] bg-[#faf6ec] px-2.5 py-1 text-[11px] font-medium text-[#343f52] dark:border-slate-800 dark:bg-[#0a0f1c] dark:text-slate-300"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <CompanionTelemetryStrip companion={companion} />
                    </div>

                    {/* Live Read-Only Progress & Open CTA */}
                    <div className="mt-5 border-t border-[#e7dcc5] pt-4 dark:border-slate-800/90">
                      <div className="mb-1.5 flex items-baseline justify-between gap-2 font-mono text-xs">
                        <span className="text-[#3c4658] dark:text-slate-300">
                          {progress.checkedCount.toLocaleString()} /{' '}
                          {progress.totalTrackables.toLocaleString()}
                          {progress.profileName ? (
                            <span className="ml-1.5 text-[11px] text-[#6b7280] dark:text-slate-400">
                              ({progress.profileName})
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={
                            progress.status === 'completed'
                              ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                              : progress.checkedCount > 0
                                ? 'font-semibold text-[#8c661c] dark:text-[#d4af5f]'
                                : 'text-[#5a6477] dark:text-slate-400'
                          }
                        >
                          {progress.percent}%
                        </span>
                      </div>

                      <progress
                        className={
                          progress.status === 'completed'
                            ? 'archive-progress archive-progress-complete'
                            : 'archive-progress'
                        }
                        value={progress.percent}
                        max={100}
                        aria-label={`${guide.title} completion progress: ${progress.percent}%`}
                      />

                      <a
                        href={guide.url}
                        className={
                          progress.status === 'in-progress'
                            ? 'mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#8c661c] px-4 py-2 text-xs font-semibold text-[#fffdf7] transition-colors hover:bg-[#755314] dark:bg-[#d4af5f] dark:text-[#070a12] dark:hover:bg-[#e2bf75]'
                            : 'mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#c7b58d] bg-[#f6f2e8] px-4 py-2 text-xs font-semibold text-[#171e2b] transition-colors hover:border-[#8c661c] hover:bg-[#ede5d2] dark:border-[#d4af5f]/40 dark:bg-[#141d31] dark:text-[#f5efe2] dark:hover:border-[#d4af5f] dark:hover:bg-[#1b2742]'
                        }
                      >
                        <span>
                          {progress.status === 'in-progress'
                            ? 'Continue Guide'
                            : progress.status === 'completed'
                              ? 'Review 100% Guide'
                              : 'Open Guide'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </main>

        {/* Archival Footer */}
        <footer className="mt-12 border-t border-[#d7c8a6] pt-6 text-xs text-[#5a6477] dark:border-slate-800/90 dark:text-slate-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              The Crystal Archive · Strictly read-only progress aggregation across {GUIDES.length} Final Fantasy
              100% guides. Individual saves are never modified by this hub.
            </p>
            <a
              href="https://github.com/Appl3Tree"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-mono text-xs font-medium text-[#8c661c] underline-offset-4 hover:underline dark:text-[#d4af5f]"
            >
              github.com/Appl3Tree
            </a>
          </div>
        </footer>
      </div>

      {firebaseEnabled && (
        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          user={user}
          cloudLoading={cloudLoading}
          onSignInGoogle={handleSignInGoogle}
          onSignInEmail={handleSignInEmail}
          onCreateAccount={handleCreateAccount}
          onResetPassword={handleResetPassword}
          onSignOut={handleSignOut}
          onRefreshCloud={handleManualRefresh}
        />
      )}
    </div>
  );
}
