const SAFE_AUTH_HOST_PATTERN =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,63}$/i;

function isPlaceholder(value: string | undefined): boolean {
  const trimmed = value?.trim().toLowerCase() ?? '';
  return !trimmed || trimmed.startsWith('replace-me') || trimmed.includes('replace-me');
}

export function getValidFirebaseAuthHost(rawDomain: string | undefined): string | null {
  const trimmed = rawDomain?.trim().toLowerCase() ?? '';
  if (!trimmed || trimmed.length > 253 || isPlaceholder(trimmed)) return null;
  if (!SAFE_AUTH_HOST_PATTERN.test(trimmed)) return null;
  try {
    const parsed = new URL(`https://${trimmed}`);
    if (parsed.hostname !== trimmed || parsed.origin !== `https://${trimmed}`) return null;
    return trimmed;
  } catch {
    return null;
  }
}

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() || '',
};

export const firebaseEnabled = Boolean(
  !isPlaceholder(firebaseConfig.apiKey) &&
    getValidFirebaseAuthHost(firebaseConfig.authDomain) &&
    !isPlaceholder(firebaseConfig.projectId) &&
    !isPlaceholder(firebaseConfig.appId),
);
