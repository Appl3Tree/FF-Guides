import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { GUIDES, SERIES_ORDER, TOTAL_SUITE_TRACKABLES } from '../src/data/guides.ts';
import {
  clampPercent,
  extractCheckedCount,
  extractTimestampMs,
  readCompanionTelemetry,
  readLocalGuideProgress,
  reconcileHubDisplay,
} from '../src/lib/progressReaders.ts';

function createMemoryStorage(initialEntries = {}) {
  const map = new Map(Object.entries(initialEntries));
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
  };
}

describe('Guide catalog invariants', () => {
  it('contains all 37 unique Final Fantasy guides with verified totals and URLs', () => {
    assert.equal(GUIDES.length, 37);
    const slugs = new Set(GUIDES.map((g) => g.slug));
    const repos = new Set(GUIDES.map((g) => g.repo));
    assert.equal(slugs.size, 37);
    assert.equal(repos.size, 37);

    for (const guide of GUIDES) {
      assert.equal(guide.url, `https://appl3tree.github.io/${guide.repo}/`);
      assert.ok(guide.totalTrackables > 0, `${guide.slug} should have positive totalTrackables`);
      assert.equal(guide.highlights.length, 3);
      assert.ok(guide.localStorageKeys.length >= 1);
    }

    assert.equal(
      TOTAL_SUITE_TRACKABLES,
      GUIDES.reduce((sum, guide) => sum + guide.totalTrackables, 0),
    );
  });

  it('assigns valid multi-category filter tags with Mainline/Spin-Offs partitioning all 37 guides', () => {
    const validCategories = new Set(SERIES_ORDER);
    const mainline = GUIDES.filter((g) => g.categories.includes('Mainline'));
    const spinoffs = GUIDES.filter((g) => g.categories.includes('Spin-Offs'));

    for (const guide of GUIDES) {
      assert.ok(guide.categories.length >= 1, `${guide.slug} must have at least one category`);
      assert.ok(
        guide.categories.includes(guide.series),
        `${guide.slug} categories must include its primary series (${guide.series})`,
      );
      for (const cat of guide.categories) {
        assert.ok(validCategories.has(cat), `${guide.slug} has unknown category ${cat}`);
      }
      assert.notEqual(
        guide.categories.includes('Mainline'),
        guide.categories.includes('Spin-Offs'),
        `${guide.slug} must belong to exactly one of Mainline or Spin-Offs`,
      );
    }

    assert.equal(mainline.length + spinoffs.length, 37);

    // All 6 Pixel Remasters must also appear under Mainline
    const pixelRemasters = GUIDES.filter((g) => g.categories.includes('Pixel Remaster'));
    assert.equal(pixelRemasters.length, 6);
    for (const pr of pixelRemasters) {
      assert.ok(pr.categories.includes('Mainline'), `${pr.slug} must match Mainline as well as Pixel Remaster`);
    }

    // FFXII: The Zodiac Age must appear under both Mainline and Ivalice
    const ff12 = GUIDES.find((g) => g.slug === 'ff12');
    assert.ok(ff12?.categories.includes('Mainline') && ff12?.categories.includes('Ivalice'));

    // FFXIII Trilogy entries must appear under both Mainline and FFXIII Trilogy
    for (const slug of ['ff13', 'ff13-2', 'ff13-lr']) {
      const entry = GUIDES.find((g) => g.slug === slug);
      assert.ok(entry?.categories.includes('Mainline') && entry?.categories.includes('FFXIII Trilogy'));
    }
  });

  it('orders guides in canonical series order (I–XVI with direct sequels beside their parent, then Ivalice, then chronological Spin-Offs)', () => {
    const slugs = GUIDES.map((g) => g.slug);
    assert.deepEqual(slugs, [
      'ff1',
      'ff2',
      'ff3',
      'ff4',
      'ff4-tay',
      'ff5',
      'ff6',
      'ff7',
      'ff7-cc',
      'ff7-doc',
      'ff7-remake',
      'ff7-rebirth',
      'ff7-ever-crisis',
      'ff8',
      'ff9',
      'ff10',
      'ff10-2',
      'ff12',
      'ff12-rw',
      'ff13',
      'ff13-2',
      'ff13-lr',
      'ff15',
      'ff16',
      'fft',
      'ffta',
      'ffta2',
      'vagrant-story',
      'ffmq',
      'ffcc',
      'ff-dimensions',
      'dissidia-012',
      'ff-type-0',
      'woff',
      'chocobo-md',
      'ff-sop',
      'ff-resonance',
    ]);

    // Mainline filter preserves strict numbered order I -> XVI
    const mainlineSlugs = GUIDES.filter((g) => g.categories.includes('Mainline')).map((g) => g.slug);
    assert.deepEqual(mainlineSlugs, [
      'ff1',
      'ff2',
      'ff3',
      'ff4',
      'ff4-tay',
      'ff5',
      'ff6',
      'ff7',
      'ff7-remake',
      'ff7-rebirth',
      'ff8',
      'ff9',
      'ff10',
      'ff10-2',
      'ff12',
      'ff13',
      'ff13-2',
      'ff13-lr',
      'ff15',
      'ff16',
    ]);

    // Every releaseSortYear matches the leading original release year in releaseYear
    for (const guide of GUIDES) {
      const firstYear = Number.parseInt(guide.releaseYear.slice(0, 4), 10);
      assert.equal(
        guide.releaseSortYear,
        firstYear,
        `${guide.slug} releaseSortYear (${guide.releaseSortYear}) should match original release year (${firstYear})`,
      );
    }
  });
});

describe('extractCheckedCount across all 5 schemas', () => {
  it('parses v2-checked localStorage & Firestore documents accurately', () => {
    const raw = {
      schemaVersion: 2,
      guideSlug: 'ff13',
      updatedAt: { seconds: 1735344000, nanoseconds: 500_000_000 },
      checked: {
        'ch01-step01': true,
        'ch01-step02': true,
        'ch01-step03': false,
        'ch01-step04': 'true',
        'ch01-step05': 1,
        '__internal__': true,
        constructor: true,
        toString: true,
      },
    };
    const parsed = extractCheckedCount('v2-checked', raw);
    assert.equal(parsed.checkedCount, 2);
    assert.equal(parsed.updatedAt, 1735344000500);
  });

  it('parses ff8 localStorage TrackerState and Firestore v2 envelope', () => {
    const localRaw = {
      completedItems: {
        'cp-balamb-1': true,
        'gf-quezacotl': true,
        'card-ifrit': false,
        prototype: true,
      },
      notes: { 'cp-balamb-1': 'Draw Siren' },
    };
    assert.equal(extractCheckedCount('ff8', localRaw).checkedCount, 2);

    const cloudRaw = {
      guideSlug: 'ff8',
      schemaVersion: 2,
      updatedAt: { toMillis: () => 1735344123456 },
      checked: { 'cp-balamb-1': true },
      state: {
        completedItems: {
          'cp-balamb-1': true,
          'gf-shiva': true,
          'sidequest-cc-group': true,
        },
      },
    };
    const parsedCloud = extractCheckedCount('ff8', cloudRaw);
    assert.equal(parsedCloud.checkedCount, 3);
    assert.equal(parsedCloud.updatedAt, 1735344123456);

    const legacyV1Cloud = {
      guideSlug: 'ff8',
      schemaVersion: 1,
      checked: { 'cp-1': true, 'cp-2': true },
    };
    assert.equal(extractCheckedCount('ff8', legacyV1Cloud).checkedCount, 2);
  });

  it('parses ff9 localStorage Library and Firestore revisioned library envelope with active profile', () => {
    const localLibrary = {
      schemaVersion: 4,
      deviceId: 'device-abc',
      selectedProfileId: 'profile.ex2',
      profiles: [
        {
          id: 'profile.default',
          name: 'First playthrough',
          updatedAt: 1700000000000,
          marks: {
            'tetra-master.card.001': { complete: true, updatedAt: 1700000000000, deviceId: 'd1' },
          },
        },
        {
          id: 'profile.ex2',
          name: 'Excalibur II Run',
          updatedAt: 1735000000000,
          marks: {
            'tetra-master.card.002': { complete: true, updatedAt: 1735000001000, deviceId: 'd1' },
            'ate.forest-keeper': { complete: true, updatedAt: 1735000005000, deviceId: 'd1' },
            'ate.time-to-escape': { complete: false, updatedAt: 1735000006000, deviceId: 'd1' },
            __proto_bad__: { complete: true, updatedAt: 1735000007000, deviceId: 'd1' },
          },
        },
      ],
    };

    const parsedLocal = extractCheckedCount('ff9', localLibrary);
    assert.equal(parsedLocal.checkedCount, 2);
    assert.equal(parsedLocal.profileName, 'Excalibur II Run');
    assert.equal(parsedLocal.updatedAt, 1735000005000);

    const cloudEnvelope = {
      guideSlug: 'ff9',
      schemaVersion: 4,
      revision: 12,
      updatedAt: '2026-12-27T12:00:00.000Z',
      library: localLibrary,
    };
    const parsedCloud = extractCheckedCount('ff9', cloudEnvelope);
    assert.equal(parsedCloud.checkedCount, 2);
    assert.equal(parsedCloud.profileName, 'Excalibur II Run');
    assert.equal(parsedCloud.updatedAt, Date.parse('2026-12-27T12:00:00.000Z'));
  });

  it('counts only canonical FFIX marks, even in a legacy flat checked map', () => {
    const parsed = extractCheckedCount('ff9', {
      checked: {
        'tetra-master.card.001': true,
        'ate.forest-keeper': { complete: true, updatedAt: 6000 },
        'blue-magic-mastery.quina.goblin-punch': true,
        'kit.synth:synthesis-recipe.butterfly-sword': true,
        'support-mastery.zidane.auto-reflect': true,
        'action-mastery.zidane.detect': true,
        'disc-1.lindblum.movie-critic-ates': true,
        'disc-2.outer-continent.conde-petie-ates': true,
        'disc-1.evil-forest.mogster-lesson-1': true,
        'disc-4.return-to-gaia.burmecia-pickup-sweep': true,
        'disc-3.on-the-high-seas.lindblum-later-shop-stock': true,
        'achievement.steam.movie-critic': { complete: true, updatedAt: 7000 },
        'status-achievement.poison': true,
        'kit.synth:synthesis-recipe.unrecognized': true,
        'ate.unrecognized': true,
        'blue-magic-mastery.quina.unrecognized': true,
        'support-mastery.zidane.unrecognized': true,
        'action-mastery.zidane.unrecognized': true,
        'disc-1.unrecognized.objective': true,
      },
    });

    assert.equal(parsed.checkedCount, 6);
    assert.equal(parsed.updatedAt, 7000);
  });

  it('counts one FFIX slot per exclusive branch and one for the Nero reward threshold', () => {
    const marks = {
      'ate.treno-hippos-prize': true,
      'ate.treno-home-sweet-home': true,
      'disc-1.lindblum.festival-freya-win': true,
      'disc-1.lindblum.festival-vivi-win': true,
      'disc-4.return-to-gaia.nero-family': true,
      'disc-4.memoria.nero-checkpoint-02': true,
      'disc-4.memoria.nero-checkpoint-03': true,
      'disc-4.memoria.nero-checkpoint-04': true,
      'disc-4.memoria.nero-checkpoint-05': true,
      'disc-4.memoria.nero-checkpoint-06': true,
      'disc-4.memoria.nero-checkpoint-07': true,
      'disc-4.memoria.nero-checkpoint-08': true,
    };
    assert.equal(extractCheckedCount('ff9', { marks }).checkedCount, 2);
    assert.equal(extractCheckedCount('ff9', {
      marks: { ...marks, 'disc-4.memoria.nero-checkpoint-09': true },
    }).checkedCount, 3);
    assert.equal(extractCheckedCount('ff9', {
      marks: { 'disc-4.return-to-gaia.nero-family-checkpoints': true },
    }).checkedCount, 1);
    assert.equal(extractCheckedCount('ff9', {
      marks: { 'achievement.steam.a-hunting-we-will-go': true },
    }).checkedCount, 1);
    assert.equal(extractCheckedCount('ff9', {
      marks: {
        'disc-1.lindblum.festival-freya-win': true,
        'achievement.steam.a-hunting-we-will-go': true,
      },
    }).checkedCount, 1);
  });

  it('uses the saved FFIX route for the numerator and dashboard denominator', () => {
    const ff9 = GUIDES.find((guide) => guide.slug === 'ff9');
    const marks = {
      'tetra-master.card.001': true,
      'advanced.excalibur-ii.acquire': true,
    };
    const standard = extractCheckedCount('ff9', { marks });
    const advanced = extractCheckedCount('ff9', { profiles: [{ marks, route: 'advanced-perfect' }] });
    const timed = extractCheckedCount('ff9', { profiles: [{ marks, route: 'excalibur-ii' }] });

    assert.equal(standard.checkedCount, 1);
    assert.equal(advanced.checkedCount, 1);
    assert.equal(standard.totalTrackables, ff9.totalTrackables);
    const display = reconcileHubDisplay(standard, timed, ff9.totalTrackables);
    assert.equal(display.source, 'cloud');
    assert.equal(display.checkedCount, 2);
    assert.ok(display.totalTrackables > ff9.totalTrackables);
    assert.equal(display.status, 'in-progress');

    const emptyTimed = extractCheckedCount('ff9', { profiles: [{ marks: {}, route: 'excalibur-ii' }] });
    const unstartedDisplay = reconcileHubDisplay(emptyTimed, null, ff9.totalTrackables);
    assert.equal(unstartedDisplay.source, 'none');
    assert.equal(unstartedDisplay.status, 'not-started');
    assert.equal(unstartedDisplay.totalTrackables, timed.totalTrackables);
  });

  it('parses ffta flat localStorage CheckedMap and Firestore v1 wrapped doc', () => {
    const localFlat = {
      'quest-global-1': true,
      'blue-goblin-punch': true,
      'cap-flan': false,
      hasOwnProperty: true,
    };
    assert.equal(extractCheckedCount('ffta', localFlat).checkedCount, 2);

    const cloudV1 = {
      guideSlug: 'ffta',
      schemaVersion: 1,
      updatedAt: 1735111000000,
      checked: {
        'quest-global-1': true,
        'quest-global-2': true,
        'quest-global-3': true,
      },
    };
    const parsed = extractCheckedCount('ffta', cloudV1);
    assert.equal(parsed.checkedCount, 3);
    assert.equal(parsed.updatedAt, 1735111000000);
  });

  it('parses ffta2 flat localStorage CheckedMap and Firestore v2 wrapped doc', () => {
    const localFlat = {
      'mission:a1-01': true,
      'bazaar:fire-sword': true,
      'achievement:1': true,
    };
    assert.equal(extractCheckedCount('ffta2', localFlat).checkedCount, 3);

    const cloudV2 = {
      guideSlug: 'ffta2',
      schemaVersion: 2,
      preferences: { compact: true },
      updatedAt: { seconds: 1735222000, nanoseconds: 0 },
      checked: {
        'mission:a1-01': true,
        'mission:a1-02': true,
      },
    };
    const parsed = extractCheckedCount('ffta2', cloudV2);
    assert.equal(parsed.checkedCount, 2);
    assert.equal(parsed.updatedAt, 1735222000000);
  });

  it('safely ignores null, primitives, arrays, malformed objects, and prototype-polluting JSON', () => {
    const schemas = ['v2-checked', 'ff8', 'ff9', 'ffta', 'ffta2'];
    for (const schema of schemas) {
      for (const bad of [null, undefined, 42, 'string', true, [], ['a'], new Date()]) {
        const res = extractCheckedCount(schema, bad);
        assert.equal(res.checkedCount, 0);
        assert.equal(res.updatedAt, null);
      }
    }

    const poisonedJson = JSON.parse(
      '{"checked":{"__proto__":true,"constructor":true,"prototype":true,"__secret__":true,"valid-key":true}}',
    );
    assert.equal(extractCheckedCount('v2-checked', poisonedJson).checkedCount, 1);

    const poisonedFlat = JSON.parse(
      '{"__proto__":true,"constructor":true,"toString":true,"quest-global-1":true}',
    );
    assert.equal(extractCheckedCount('ffta', poisonedFlat).checkedCount, 1);
  });
});

describe('readLocalGuideProgress candidate resolution & resilience', () => {
  const ff13Guide = GUIDES.find((g) => g.slug === 'ff13');

  it('prefers per-UID key (:uid:<uid> and :user:<uid>) when signed in, falling back to :guest and bare key', () => {
    const storage = createMemoryStorage({
      'ff13Guide.state.v2:uid:user-42': JSON.stringify({
        checked: { a: true, b: true, c: true },
        updatedAt: 2000,
      }),
      'ff13Guide.state.v2:guest': JSON.stringify({
        checked: { a: true },
        updatedAt: 1000,
      }),
    });

    const signedIn = readLocalGuideProgress(ff13Guide, 'user-42', storage);
    assert.equal(signedIn?.checkedCount, 3);

    const guest = readLocalGuideProgress(ff13Guide, null, storage);
    assert.equal(guest?.checkedCount, 1);

    const userColonStorage = createMemoryStorage({
      'ff13Guide.state.v2:user:user-99': JSON.stringify({
        checked: { x: true, y: true },
      }),
    });
    assert.equal(readLocalGuideProgress(ff13Guide, 'user-99', userColonStorage)?.checkedCount, 2);

    const bareFallbackStorage = createMemoryStorage({
      'ff13Guide.state.v2': JSON.stringify({
        checked: { legacy1: true, legacy2: true, legacy3: true, legacy4: true },
      }),
    });
    assert.equal(readLocalGuideProgress(ff13Guide, 'user-missing', bareFallbackStorage)?.checkedCount, 4);
  });

  it('hides an owned FFIX save and its companion details from other accounts and guests', () => {
    const ff9 = GUIDES.find((guide) => guide.slug === 'ff9');
    const ownedEntries = {
      'FFIX-Guide.localOwnerUid': '  user-A  ',
      'FFIX-Guide.progress': JSON.stringify({
        profiles: [{ name: 'Private run', marks: { 'ate.forest-keeper': true } }],
      }),
      'ff-guides:companion:ff9': JSON.stringify({ currentLabel: 'Evil Forest' }),
    };
    const storage = createMemoryStorage(ownedEntries);
    for (const uid of ['user-B', null]) {
      assert.equal(readLocalGuideProgress(ff9, uid, storage), null);
      assert.equal(readCompanionTelemetry('ff9', storage, uid), null);
    }
    assert.equal(readLocalGuideProgress(ff9, 'user-A', storage)?.profileName, 'Private run');
    assert.equal(readCompanionTelemetry('ff9', storage, 'user-A')?.currentLabel, 'Evil Forest');

    const scopedStorage = createMemoryStorage({
      ...ownedEntries,
      'FFIX-Guide.progress:uid:user-B': JSON.stringify({
        profiles: [{ name: 'My run', marks: { 'tetra-master.card.001': true } }],
      }),
    });
    assert.equal(readLocalGuideProgress(ff9, 'user-B', scopedStorage)?.profileName, 'My run');

    const unownedStorage = createMemoryStorage({ ...ownedEntries, 'FFIX-Guide.localOwnerUid': ' ' });
    assert.equal(readLocalGuideProgress(ff9, null, unownedStorage)?.checkedCount, 1);
    assert.equal(readCompanionTelemetry('ff9', unownedStorage)?.currentLabel, 'Evil Forest');

    // Parked off-slot account save at FFIX-Guide.pending.v1.<uid> is read for that user
    // and takes precedence over any stashed :guest save.
    const parkedStorage = createMemoryStorage({
      ...ownedEntries,
      'FFIX-Guide.pending.v1.user-B': JSON.stringify({
        profiles: [{ name: 'Parked B run', marks: { 'tetra-master.card.001': true } }],
      }),
      'FFIX-Guide.progress:guest': JSON.stringify({
        profiles: [{
          name: 'Stashed guest',
          marks: {
            'ate.forest-keeper': true,
            'tetra-master.card.001': true,
            'tetra-master.card.002': true,
          },
        }],
      }),
    });
    const parkedB = readLocalGuideProgress(ff9, 'user-B', parkedStorage);
    assert.equal(parkedB?.profileName, 'Parked B run');
    assert.equal(parkedB?.checkedCount, 1);

    // Even a zero-mark parked save belongs to user-B and must not fall back to guest data.
    const emptyParkedStorage = createMemoryStorage({
      ...ownedEntries,
      'FFIX-Guide.pending.v1.user-B': JSON.stringify({
        profiles: [{ name: 'Fresh B run', marks: {} }],
      }),
      'FFIX-Guide.progress:guest': JSON.stringify({
        profiles: [{ name: 'Stashed guest', marks: { 'ate.forest-keeper': true } }],
      }),
    });
    const emptyParkedB = readLocalGuideProgress(ff9, 'user-B', emptyParkedStorage);
    assert.equal(emptyParkedB?.profileName, 'Fresh B run');
    assert.equal(emptyParkedB?.checkedCount, 0);

    // Guest reading :guest succeeds even while FFIX-Guide.localOwnerUid protects user-A's bare slot.
    const guestProtected = readLocalGuideProgress(ff9, null, parkedStorage);
    assert.equal(guestProtected?.profileName, 'Stashed guest');
    assert.equal(guestProtected?.checkedCount, 3);
    assert.equal(readCompanionTelemetry('ff9', parkedStorage, null), null);

    const ownerReadFailsStorage = {
      getItem(key) {
        if (key === 'FFIX-Guide.localOwnerUid') throw new Error('SecurityError');
        return ownedEntries[key] ?? null;
      },
    };
    assert.equal(readLocalGuideProgress(ff9, 'user-A', ownerReadFailsStorage), null);
    assert.equal(readCompanionTelemetry('ff9', ownerReadFailsStorage, 'user-A'), null);
  });

  it('never throws on corrupt JSON or throwing storage.getItem', () => {
    const corruptStorage = createMemoryStorage({
      'ff13Guide.state.v2:guest': '{not valid json!!!',
      'ff13Guide.state.v2': 'null',
    });
    assert.equal(readLocalGuideProgress(ff13Guide, null, corruptStorage), null);

    const throwingStorage = {
      getItem() {
        throw new Error('SecurityError: storage blocked');
      },
    };
    assert.equal(readLocalGuideProgress(ff13Guide, 'uid-1', throwingStorage), null);
  });
});

describe('reconcileHubDisplay & percent clamping', () => {
  it('clamps percentages strictly within 0..100 without premature 0% or 100%', () => {
    assert.equal(clampPercent(0, 100), 0);
    assert.equal(clampPercent(-5, 100), 0);
    assert.equal(clampPercent(1, 2935), 1);
    assert.equal(clampPercent(2934, 2935), 99);
    assert.equal(clampPercent(2935, 2935), 100);
    assert.equal(clampPercent(3500, 2935), 100);
    assert.equal(clampPercent(10, 0), 0);
  });

  it('reconciles cloud vs local sources and statuses cleanly', () => {
    // Untouched guide
    const untouched = reconcileHubDisplay(null, null, 486);
    assert.deepEqual(untouched, {
      checkedCount: 0,
      totalTrackables: 486,
      percent: 0,
      source: 'none',
      status: 'not-started',
      updatedAt: null,
    });

    // Empty local shell still displays Ready (none)
    const emptyLocal = reconcileHubDisplay({ checkedCount: 0, updatedAt: null }, null, 486);
    assert.equal(emptyLocal.source, 'none');
    assert.equal(emptyLocal.status, 'not-started');

    // Local progress only
    const localOnly = reconcileHubDisplay({ checkedCount: 50, updatedAt: 1000 }, null, 100);
    assert.equal(localOnly.source, 'local');
    assert.equal(localOnly.percent, 50);
    assert.equal(localOnly.status, 'in-progress');

    // Cloud ahead of local
    const cloudAhead = reconcileHubDisplay(
      { checkedCount: 10, updatedAt: 1000 },
      { checkedCount: 40, updatedAt: 2000, profileName: 'Main' },
      100,
    );
    assert.equal(cloudAhead.source, 'cloud');
    assert.equal(cloudAhead.checkedCount, 40);
    assert.equal(cloudAhead.profileName, 'Main');

    // Local ahead of cloud when cloud is older (unsynced offline work)
    const localAhead = reconcileHubDisplay(
      { checkedCount: 65, updatedAt: 3000 },
      { checkedCount: 40, updatedAt: 2000 },
      100,
    );
    assert.equal(localAhead.source, 'local');
    assert.equal(localAhead.checkedCount, 65);

    // Completed guide over denominator clamps both checkedCount and percent cleanly
    const complete = reconcileHubDisplay(
      null,
      { checkedCount: 420, updatedAt: 5000 },
      406,
    );
    assert.equal(complete.source, 'cloud');
    assert.equal(complete.checkedCount, 406);
    assert.equal(complete.percent, 100);
    assert.equal(complete.status, 'completed');
  });

  it('excludes optional FFXIII-2 DLC/adornment/PS3-only keys from core 460 count', () => {
    const parsed = extractCheckedCount(
      'v2-checked',
      {
        checked: {
          'ep01-st-01': true,
          'frag-001': true,
          'bestiary-dlc-01': true,
          'dlc-omega': true,
          'adorn-lucky-clover': true,
          'ach-master-of-time': true,
        },
        updatedAt: 5000,
      },
      'ff13-2',
    );
    assert.equal(parsed.checkedCount, 2);
  });

  it('excludes optional FF I spell-opt-* keys from core 296 True 100% count', () => {
    const parsed = extractCheckedCount(
      'v2-checked',
      {
        checked: {
          'check-step-01': true,
          'spell-white-1-cure': true,
          'spell-opt-white-1-blink': true,
          'spell-opt-black-8-kill': true,
        },
        updatedAt: 5000,
      },
      'ff1',
    );
    assert.equal(parsed.checkedCount, 2);
  });

  it('excludes optional FF VII legacy-ach-* Steam 2013 keys from core 309 True 100% count', () => {
    const parsed = extractCheckedCount(
      'v2-checked',
      {
        checked: {
          'step-01': true,
          'mat-knights-of-the-round': true,
          'legacy-ach-materia-overlord': true,
          'legacy-ach-gold-chocobo': true,
        },
        updatedAt: 5000,
      },
      'ff7',
    );
    assert.equal(parsed.checkedCount, 2);
  });

  it('ignores foreign-owned single-key local saves when signed in as another user', () => {
    const ffta2 = GUIDES.find((g) => g.slug === 'ffta2');
    const ff8 = GUIDES.find((g) => g.slug === 'ff8');
    assert.ok(ffta2 && ff8);
    const map = new Map([
      ['ffta2Guide.checked', JSON.stringify({ 'mission:A1-01': true, 'mission:A1-06': true })],
      ['ffta2Guide.syncBaseline.v1', JSON.stringify({ uid: 'user-A', checked: {} })],
      ['ffviii-tracker-v2', JSON.stringify({ completedItems: { 'gf-ifrit': true } })],
      [
        'ffviii-tracker-sync-baselines-v1',
        JSON.stringify({ baselines: {}, localProvenance: { ownerUid: 'user-A', snapshot: {} } }),
      ],
    ]);
    const storage = { getItem: (k) => map.get(k) ?? null };
    assert.equal(readLocalGuideProgress(ffta2, 'user-B', storage), null);
    assert.equal(readLocalGuideProgress(ffta2, 'user-A', storage)?.checkedCount, 2);
    assert.equal(readLocalGuideProgress(ff8, 'user-B', storage), null);
    assert.equal(readLocalGuideProgress(ff8, 'user-A', storage)?.checkedCount, 1);
  });

  it('extractTimestampMs rejects invalid inputs safely', () => {
    assert.equal(extractTimestampMs(-1), null);
    assert.equal(extractTimestampMs(NaN), null);
    assert.equal(extractTimestampMs('not-a-date'), null);
    assert.equal(
      extractTimestampMs({
        toMillis() {
          throw new Error('boom');
        },
      }),
      null,
    );
  });
});

describe('readCompanionTelemetry active-run & playstyle parsing', () => {
  it('parses valid ff-guides:companion:<slug> payloads across all playstyles and sanitizes text lengths', () => {
    const longLabel = `  Chapter 11:\n\t${'A'.repeat(160)}  `;
    const longCutoff = `Point of No Return:\u0000 ${'B'.repeat(150)}`;
    const storage = createMemoryStorage({
      'ff-guides:companion:ff13': JSON.stringify({
        playstyle: 'story',
        focusMode: true,
        currentLabel: 'Chapter 3 · Lake Bresha',
        nextCutoff: 'Ch. 9 Palamecia — Doctor’s Code',
        updatedAt: 1735000000000,
      }),
      'ff-guides:companion:ff8': JSON.stringify({
        playstyle: 'platinum',
        focusMode: false,
        currentLabel: 'Disc 2 · Fisherman’s Horizon',
        nextCutoff: 'Disc 3 End · Lunatic Pandora Cutoff',
        updatedAt: '2026-05-01T12:00:00.000Z',
      }),
      'ff-guides:companion:ffta2': JSON.stringify({
        playstyle: '100%',
        focusMode: true,
        currentLabel: longLabel,
        nextCutoff: longCutoff,
        updatedAt: 1735111111111,
      }),
    });

    const ff13 = readCompanionTelemetry('ff13', storage);
    assert.deepEqual(ff13, {
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Chapter 3 · Lake Bresha',
      nextCutoff: 'Ch. 9 Palamecia — Doctor’s Code',
      updatedAt: 1735000000000,
    });

    const ff8 = readCompanionTelemetry('ff8', storage);
    assert.deepEqual(ff8, {
      playstyle: 'platinum',
      focusMode: false,
      currentLabel: 'Disc 2 · Fisherman’s Horizon',
      nextCutoff: 'Disc 3 End · Lunatic Pandora Cutoff',
      updatedAt: Date.parse('2026-05-01T12:00:00.000Z'),
    });

    const ffta2 = readCompanionTelemetry('ffta2', storage);
    assert.ok(ffta2);
    assert.equal(ffta2.playstyle, '100%');
    assert.equal(ffta2.focusMode, true);
    assert.equal(ffta2.currentLabel?.length, 120);
    assert.ok(ffta2.currentLabel?.startsWith('Chapter 11: AAAA'));
    assert.equal(ffta2.nextCutoff?.length, 120);
    assert.ok(!ffta2.nextCutoff?.includes('\u0000'));
  });

  it('resists malformed JSON, non-object payloads, invalid playstyles, and throwing storage', () => {
    const storage = createMemoryStorage({
      'ff-guides:companion:ff9': '{not valid json',
      'ff-guides:companion:ff15': JSON.stringify(['story', true]),
      'ff-guides:companion:ff16': JSON.stringify('100%'),
      'ff-guides:companion:woff': JSON.stringify(null),
      'ff-guides:companion:ff-type-0': JSON.stringify({
        playstyle: 'speedrun',
        currentLabel: 'Chapter 2 · Togoreth',
      }),
    });

    assert.equal(readCompanionTelemetry('ff9', storage), null);
    assert.equal(readCompanionTelemetry('ff15', storage), null);
    assert.equal(readCompanionTelemetry('ff16', storage), null);
    assert.equal(readCompanionTelemetry('woff', storage), null);

    const type0 = readCompanionTelemetry('ff-type-0', storage);
    assert.deepEqual(type0, {
      playstyle: null,
      focusMode: false,
      currentLabel: 'Chapter 2 · Togoreth',
      nextCutoff: null,
      updatedAt: null,
    });

    const throwingStorage = {
      getItem() {
        throw new Error('SecurityError: storage blocked');
      },
    };
    assert.equal(readCompanionTelemetry('ff13', throwingStorage), null);
    assert.equal(readCompanionTelemetry('ff13', null), null);
  });

  it('is immune to prototype-polluting JSON and strips unsafe keys', () => {
    const storage = createMemoryStorage({
      'ff-guides:companion:ff7-remake':
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"evil":1}},"prototype":{"x":2}}',
      'ff-guides:companion:ff7-rebirth':
        '{"__proto__":{"polluted":true},"playstyle":"100%","currentLabel":"Ch. 7 · Corel","extraEvil":"ignored"}',
    });

    assert.equal(readCompanionTelemetry('ff7-remake', storage), null);

    const rebirth = readCompanionTelemetry('ff7-rebirth', storage);
    assert.deepEqual(rebirth, {
      playstyle: '100%',
      focusMode: false,
      currentLabel: 'Ch. 7 · Corel',
      nextCutoff: null,
      updatedAt: null,
    });
    assert.equal(Object.prototype.hasOwnProperty.call(rebirth, '__proto__'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(rebirth, 'extraEvil'), false);
    assert.equal(/** @type {Record<string, unknown>} */ ({}).polluted, undefined);
    assert.equal(readCompanionTelemetry('__proto__', storage), null);
    assert.equal(readCompanionTelemetry('constructor', storage), null);
  });

  it('returns null safely for missing keys, empty payloads, and never writes to storage', () => {
    let writeAttempted = false;
    const readOnlyStorage = {
      getItem(key) {
        if (key === 'ff-guides:companion:ffta') return '   ';
        if (key === 'ff-guides:companion:ff13-lr') return '{}';
        return null;
      },
      setItem() {
        writeAttempted = true;
        throw new Error('must never write');
      },
      removeItem() {
        writeAttempted = true;
        throw new Error('must never remove');
      },
    };

    assert.equal(readCompanionTelemetry('ff13-2', readOnlyStorage), null);
    assert.equal(readCompanionTelemetry('ffta', readOnlyStorage), null);
    assert.equal(readCompanionTelemetry('ff13-lr', readOnlyStorage), null);
    assert.equal(readCompanionTelemetry('', readOnlyStorage), null);
    assert.equal(writeAttempted, false);
  });
});
