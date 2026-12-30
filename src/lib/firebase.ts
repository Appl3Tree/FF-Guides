import type { FirebaseApp } from 'firebase/app';
import type {
  Auth,
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as fbSignOut,
} from 'firebase/auth';
import type { Firestore, doc, getDoc } from 'firebase/firestore/lite';
import type { GuideCatalogEntry, GuideSlug } from '../data/guides';
import { firebaseConfig, firebaseEnabled } from './firebaseConfig';
import { extractCheckedCount, type ParsedGuideProgress } from './progressReaders';

export { firebaseEnabled };
export type { User as FirebaseUser };

export const SUITE_SSO_KEY = 'ff-guides:sso';

export function broadcastSuiteSso(uid: string | null): void {
  const message = { uid, updatedAt: Date.now() };
  try {
    window.localStorage.setItem(SUITE_SSO_KEY, JSON.stringify(message));
  } catch {
    // Storage may be unavailable even when BroadcastChannel works.
  }
  try {
    const channel = new BroadcastChannel(SUITE_SSO_KEY);
    try {
      channel.postMessage(message);
    } finally {
      channel.close();
    }
  } catch {
    // Not all browsers support BroadcastChannel.
  }
}

export interface HubFirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  googleProvider: GoogleAuthProvider;
  signInWithPopup: typeof signInWithPopup;
  signInWithEmailAndPassword: typeof signInWithEmailAndPassword;
  createUserWithEmailAndPassword: typeof createUserWithEmailAndPassword;
  sendPasswordResetEmail: typeof sendPasswordResetEmail;
  signOut: typeof fbSignOut;
  onAuthStateChanged: typeof onAuthStateChanged;
  doc: typeof doc;
  getDoc: typeof getDoc;
}

let cachedServicesPromise: Promise<HubFirebaseServices | null> | null = null;

/**
 * Dynamically imports Firebase Auth and read-only Firestore Lite modules so
 * local-only guests never download or initialize cloud sync code.
 */
export async function loadFirebaseServices(): Promise<HubFirebaseServices | null> {
  if (!firebaseEnabled) return null;
  if (!cachedServicesPromise) {
    cachedServicesPromise = (async () => {
      const [appMod, authMod, firestoreMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore/lite'),
      ]);
      const existing = appMod.getApps()[0];
      const app = existing ?? appMod.initializeApp(firebaseConfig);
      let auth: Auth;
      try {
        auth = authMod.initializeAuth(app, {
          persistence: authMod.browserLocalPersistence,
          popupRedirectResolver: authMod.browserPopupRedirectResolver,
        });
      } catch (error) {
        if (!(error instanceof Error && 'code' in error && error.code === 'auth/already-initialized')) {
          throw error;
        }
        auth = authMod.getAuth(app);
        await authMod.setPersistence(auth, authMod.browserLocalPersistence);
      }
      const db = firestoreMod.getFirestore(app);
      const googleProvider = new authMod.GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: 'select_account' });

      return {
        app,
        auth,
        db,
        googleProvider,
        signInWithPopup: authMod.signInWithPopup,
        signInWithEmailAndPassword: authMod.signInWithEmailAndPassword,
        createUserWithEmailAndPassword: authMod.createUserWithEmailAndPassword,
        sendPasswordResetEmail: authMod.sendPasswordResetEmail,
        signOut: authMod.signOut,
        onAuthStateChanged: authMod.onAuthStateChanged,
        doc: firestoreMod.doc,
        getDoc: firestoreMod.getDoc,
      };
    })().catch((err) => {
      cachedServicesPromise = null;
      throw err;
    });
  }
  return cachedServicesPromise;
}

export interface CloudReadSummary {
  bySlug: Partial<Record<GuideSlug, ParsedGuideProgress | null>>;
  failedCount: number;
}

/**
 * Strictly read-only Firestore aggregation across the guide catalog in parallel.
 * Uses `Promise.allSettled` so a missing or unreadable guide document never blocks the hub.
 */
export async function readAllCloudGuideProgress(
  uid: string,
  guides: readonly GuideCatalogEntry[],
): Promise<CloudReadSummary> {
  const services = await loadFirebaseServices();
  if (!services) {
    return { bySlug: {}, failedCount: 0 };
  }

  const results = await Promise.allSettled(
    guides.map(async (guide) => {
      const ref = services.doc(services.db, 'users', uid, 'guides', guide.slug);
      const snap = await services.getDoc(ref);
      if (!snap.exists()) {
        return { slug: guide.slug, progress: null as ParsedGuideProgress | null };
      }
      const data = snap.data();
      return {
        slug: guide.slug,
        progress: extractCheckedCount(guide.schemaType, data, guide.slug),
      };
    }),
  );

  const bySlug: Partial<Record<GuideSlug, ParsedGuideProgress | null>> = {};
  let failedCount = 0;

  for (const outcome of results) {
    if (outcome.status === 'fulfilled') {
      bySlug[outcome.value.slug] = outcome.value.progress;
    } else {
      failedCount += 1;
    }
  }

  return { bySlug, failedCount };
}

export function formatFirebaseAuthError(error: unknown, fallback: string): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string'
      ? error.code
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email address or password. Please check your credentials and try again.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Choose a stronger password (at least 6 characters).';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a moment and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Allow popups for this site and retry.';
    case 'auth/network-request-failed':
      return 'Could not connect to cloud sign-in. Check your internet connection.';
    default:
      return fallback;
  }
}
