MAINTENANCE TRACKER — VERSION 1.1

CONTENTS
- index.html, styles.css, app.js: application
- manifest.webmanifest: install metadata
- sw.js: offline caching service worker
- icon-192.png, icon-512.png: install icons

VERSION 1.1 ADDITIONS
- Breakdown report creation from a maintenance task.
- Optional photograph, visual inspection and likely root cause for each part assigned to the equipment type.
- Parts may be documented even when they were not replaced.
- A report cover page summarises the task and replaced components.
- Each part with a photo or comment receives its own inspection page.
- Print-friendly report layout; use the browser's Print / Save as PDF function to create the PDF.
- Email draft preparation using the recipient address configured in Settings.
- Photos are compressed and stored in IndexedDB separately from the main maintenance database.
- Temporary photographs expire after the configured retention period (default 7 days).
- Expired photos are cleaned up when the app is next opened. Browser apps cannot guarantee a background deletion while fully closed.
- Existing V1.0 localStorage database is retained. V1.1 adds default settings and optional task inspection fields without resetting existing records.

FIRST USE / UPGRADE
1. Back up the current V1.0 database: Settings > Export backup.
2. Replace the files in the GitHub Pages repository with all files from this V1.1 package. Upload the files into the repository root, alongside index.html; do not upload the ZIP itself.
3. Commit the changes and wait for GitHub Pages to publish.
4. On the phone, open the app website in the same browser/profile used for V1.0. Refresh the page, then close and reopen the installed app. If the old version remains, fully close the app and reopen it once more.
5. Do not uninstall the app, clear browser data, or switch browsers. The V1.0 localStorage database is retained in the same browser profile.
6. Open Settings, enter your email address and choose the temporary photo retention period. The default is 7 days.

REPORT WORKFLOW
1. Open an equipment record and choose Add maintenance task.
2. Enter the date, task type and work performed / breakdown summary.
3. Select replaced parts and quantities as before.
4. For any assigned part, optionally take/select one photograph and enter Visual inspection and/or Likely root cause. This can be done for parts that were not replaced.
5. Save task & prepare report. The maintenance record is saved and a report preview is displayed.
6. Choose Print / Save as PDF. On Android, choose Save as PDF in the print destination options. On iPhone, use the print/share options to save the PDF to Files. On desktop, choose Save as PDF.
7. Choose Prepare email to open an email draft. Attach the PDF you just saved and send it to the configured address.

IMPORTANT EMAIL LIMITATION
This is a static GitHub Pages application with no private server or email credentials. A browser app cannot silently send an email with a PDF attachment by itself. V1.1 opens a pre-addressed email draft, but you must attach the saved PDF and press Send. Fully automatic sending would require a secure backend/email service and authentication; email credentials must never be embedded in the public app code.

PHOTO RETENTION
Photographs are not placed in localStorage or the JSON maintenance backup. They are compressed and stored in separate IndexedDB storage on this device. Expired photos are deleted the next time the app is opened after their expiry time. The configured period controls the expiry time; if the app is not opened for a while, cleanup is delayed until the next launch. The PDF that you save/email is independent and will retain its embedded images.

DATA SAFETY
- V1.1 uses the same localStorage database key as V1.0; it does not reset existing equipment, parts, or maintenance tasks.
- Export a JSON backup before every software update and keep it somewhere safe.
- Do not uninstall the app, clear browser data, or change browser profiles during an update.
- The app is single-device and offline-first; it does not synchronise to a server.
- Local browser storage is not encrypted. Use a device passcode and keep backups secure.
- The administrator PIN is basic local access control, not strong security. Default PIN is 1234; change it immediately.

INSTALL
Host the extracted files on an HTTPS static host such as GitHub Pages. Open the HTTPS address in Chrome on Android or Safari on iPhone and install/add to Home Screen. Keep the app in the same browser profile to retain its local data.
