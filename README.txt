MAINTENANCE TRACKER — VERSION 2.2

CONTENTS
- index.html, styles.css, app.js: application
- manifest.webmanifest: install metadata
- sw.js: offline caching service worker
- icon-192.png, icon-512.png: install icons

VERSION 2.2 — QUALITY CONTROL REPORTING
- QC PDF layout update: every general finding is rendered as a separate report page. Multiple findings therefore flow onto separate A4 pages, with one finding and its photograph per page.
- Adds a separate QC workflow while retaining the existing maintenance workflow and all existing maintenance records.
- Create Paint Coating Inspection Records against registered equipment.
- Select components assigned to the equipment type and include the required components in each individual QC report.
- Record coating thickness in microns (µm) after sandblasting, after primer application and after final painting.
- Sandblasting measurements are optional. Blank readings at any stage are reported as “Not measured”. No pass/fail assessment or acceptance limits are invented.
- Add general findings with optional camera or gallery photographs. Each general finding is now placed on its own A4 report page, with its own image and description, rather than grouping all findings onto one page.
- Save QC reports as drafts, reopen them, complete them and generate a tabulated A4 PDF report.
- QC report records are stored in the existing local database and are included in the JSON backup. Photographs remain in separate temporary IndexedDB storage and are not included in the JSON backup.

MAINTENANCE FEATURES CARRIED FORWARD
- Equipment register, equipment types, locations, parts database and equipment-type component assignments.
- Maintenance tasks, replaced components, searchable component inspections, photos, general findings, drafts and report archive.
- GSTSA-style maintenance report cover and A4 PDF printing.
- Existing maintenance data key and photo-store database names are retained.

FIRST USE / UPGRADE
1. Export a JSON backup: Settings > Export backup. Save it somewhere safe.
2. Extract this V2.2 ZIP file.
3. Upload all eight individual files into the existing GitHub Pages repository root, replacing the existing files. Do not upload the ZIP itself or place the files inside an extra folder.
4. Commit the changes and wait for GitHub Pages to publish.
5. Open the app using the same browser/profile as before, refresh, then close and reopen the installed app.
6. Do not uninstall the app, clear browser data or switch browsers during the update. Existing equipment, parts, assignments and maintenance reports are stored under the retained local database key.
7. The app remains offline-first and single-device. It does not synchronise data to a server.

QC WORKFLOW
1. Open the QC tab, select an equipment item and choose New QC report; or open an equipment record and choose Add QC report.
2. Enter the inspection date, inspector and optional report reference/notes.
3. Select the components to include from the parts assigned to that equipment type.
4. Enter the micron readings after sandblasting (optional), primer application and final painting. Leave a reading blank if it was not taken.
5. Add any general findings and optional photographs.
6. Save as draft to continue later, or Complete QC report to save the record and open the report preview.
7. Use Print / Save as PDF. Choose A4 portrait in the browser print dialog if the browser does not retain the page setting. The email button opens a draft; attach the PDF manually.
8. Completed QC reports can be viewed from the QC tab. Settings > Previous QC reports provides administrator-protected access to reopen, edit or view reports.

MAINTENANCE REPORT WORKFLOW
1. Open an equipment record and choose Add maintenance task.
2. Enter the date, task type and work performed / breakdown summary.
3. Select replaced parts and quantities.
4. Optionally document assigned components with visual inspection, likely root cause and photographs. Add general findings where needed.
5. Save as draft or complete the task and prepare the report.
6. Use Print / Save as PDF to save the report. Attach the saved PDF manually when emailing.

PHOTOGRAPH RETENTION AND BACKUPS
- Photographs are compressed and stored separately from the main local database in IndexedDB.
- Temporary photographs expire after the retention period configured in Settings (default 7 days). Expired photographs are cleaned up the next time the app is opened; background cleanup while the app is fully closed cannot be guaranteed.
- JSON backups include equipment, parts, maintenance records and QC report data, but do not include photo files stored in IndexedDB. Export PDFs separately if they must be retained with their photographs.
- Saved PDFs are external files and are not automatically retained by the app.

EMAIL LIMITATION
This is a static GitHub Pages application with no private server or email credentials. The email action opens a pre-addressed email draft, but you must attach the PDF you saved and press Send. Automatic email delivery would require a secure backend and authentication; credentials must never be embedded in public app code.

DATA SAFETY
- The existing main localStorage database key is retained to preserve current maintenance data.
- The existing photo database/object-store names are retained.
- Export a JSON backup before every software update and keep it somewhere safe.
- Do not uninstall the app, clear browser data or change browser profiles during an update.
- Local browser storage is not encrypted. Use a device passcode and keep backups secure.
- The administrator PIN is basic local access control, not strong security. The default PIN is 1234; change it immediately.

INSTALL
Host the extracted files on an HTTPS static host such as GitHub Pages. Open the HTTPS address in Chrome on Android or Safari on iPhone and install/add to Home Screen. Keep the app in the same browser profile to retain its local data.
