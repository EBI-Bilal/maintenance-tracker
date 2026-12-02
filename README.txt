MAINTENANCE TRACKER — VERSION 1.0

CONTENTS
- index.html, styles.css, app.js: application
- manifest.webmanifest: install metadata
- sw.js: offline caching service worker

IMPORTANT
This is a single-device, offline-first prototype. Data is stored in this browser's local storage.
It is not encrypted and does not synchronise to other devices. Do not use it as the only copy
of critical maintenance records. Export backups regularly.

FIRST USE
1. Open Settings.
2. Add equipment types (e.g. HC28 Drifter, HC25 Drifter).
3. Add locations (e.g. Black Chrome, Tumela, Workshop).
4. Add parts in Parts database.
5. Configure each equipment type and assign its applicable parts.
6. Add equipment in Equipment.
7. Open an equipment item and record maintenance.

ADMIN
Default PIN: 1234. Change it immediately in Settings.
The PIN is a basic local access control, not strong security. Anyone with access to browser
storage or developer tools may bypass it. Use a device passcode and keep backups secure.

INSTALL ON ANDROID
1. Host this folder on an HTTPS static web host (GitHub Pages is a free option).
2. Open the HTTPS website in Chrome on your phone.
3. Use the browser menu > Install app / Add to Home screen.
4. Launch it from the new home-screen icon.
The first visit must be online so the app files can be cached. It then works offline.

INSTALL ON IPHONE
1. Open the HTTPS website in Safari.
2. Tap Share > Add to Home Screen.
3. Enable Open as Web App if shown, then tap Add.
The first visit must be online.

LOCAL TESTING
Service workers require HTTPS or localhost. On a computer, run a local static server from
this folder, for example:
  python -m http.server 8000
Then open http://localhost:8000 in your browser.

BACKUP
Settings > Export backup downloads a JSON backup. Keep a copy somewhere safe.
Settings > Import backup replaces the current data; export first.

CURRENT LIMITATIONS
- No cloud sync or multi-user access.
- No automated reminders, operating-hour tracking, attachments/photos, or PDF reports yet.
- The local PIN is not a substitute for secure server-side authentication.

App icons (192x192 and 512x512 PNG) are included for installation support.
