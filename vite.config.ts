import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const SAFE_AUTH_HOST_PATTERN =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,63}$/i;

function isPlaceholder(value: string | undefined): boolean {
  const trimmed = value?.trim().toLowerCase() ?? '';
  return !trimmed || trimmed.startsWith('replace-me') || trimmed.includes('replace-me');
}

function getSafeAuthHost(rawDomain: string | undefined): string | null {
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

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const safeAuthHost = getSafeAuthHost(env.VITE_FIREBASE_AUTH_DOMAIN);
  const firebaseConfigured = Boolean(
    safeAuthHost &&
      !isPlaceholder(env.VITE_FIREBASE_API_KEY) &&
      !isPlaceholder(env.VITE_FIREBASE_PROJECT_ID) &&
      !isPlaceholder(env.VITE_FIREBASE_APP_ID),
  );

  const cspDirectives = firebaseConfigured
    ? [
        "default-src 'self'",
        "script-src 'self' https://apis.google.com",
        "style-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        `connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://${safeAuthHost}`,
        `frame-src 'self' https://${safeAuthHost} https://accounts.google.com`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ]
    : [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ];

  const productionCspMeta = `<meta http-equiv="Content-Security-Policy" content="${cspDirectives.join('; ')}" />`;

  return {
    base: '/FF-Guides/',
    plugins: [
      react(),
      {
        name: 'inject-production-csp',
        transformIndexHtml(html) {
          if (command === 'build') {
            return html.replace('<!-- __PRODUCTION_CSP__ -->', () => productionCspMeta);
          }
          return html.replace('<!-- __PRODUCTION_CSP__ -->', '');
        },
      },
    ],
    build: {
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replace(/\\/g, '/');
            if (/node_modules\/@?firebase\//.test(normalized)) {
              return 'firebase-vendor';
            }
            if (/node_modules\/(?:react|react-dom|scheduler)\//.test(normalized)) {
              return 'react-vendor';
            }
            return undefined;
          },
        },
      },
    },
  };
});
