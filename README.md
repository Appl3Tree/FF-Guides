# The Crystal Archive — Final Fantasy 100% Guides Hub

Unified launcher and read-only progress dashboard for the complete **36-title Final Fantasy 100% Perfect Game Guides Suite** hosted on `https://appl3tree.github.io/`.

## Architecture & Read-Only Safety
- **Zero-Mutation Progress Aggregation:** This hub strictly reads existing saves and never writes to, deletes, or migrates any individual guide's `localStorage` keys or Firestore documents.
- **Same-Origin SSO:** When configured with the shared `ff-guides` Firebase project (`VITE_FIREBASE_*`), signing in once here shares authentication across all 36 guides on `appl3tree.github.io` and reads `/users/{uid}/guides/{slug}` via Firestore `getDoc` in parallel.
- **Shared Firebase Project Compatibility:** This repository intentionally does **not** ship a `firestore.rules` file so deployments never overwrite the shared `ff-guides` project rules governing all guides' distinct document schemas (`v2-checked`, `ff8`, `ff9`, `ffta`, `ffta2`). The hub only requires read permission on `/users/{uid}/guides/{slug}` for the authenticated owner `uid`.
- **Strict CSP:** Production builds inject a strict Content Security Policy with zero `'unsafe-inline'` in `script-src` and `style-src`.

## Development
```bash
npm install
npm run dev
npm run lint && npm run typecheck && npm test && npm run build
```
