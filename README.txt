GSTSA WORKSHOP MANAGEMENT — VERSION 3.3

PURPOSE
Single Project Engineer workspace covering all five GSTSA workshops. This is a local/offline-first application release; it does not yet implement separate workshop user portals, central cloud synchronisation or multi-user permissions.

WORKSHOPS INCLUDED
1. Drifter workshop: breakdown reports, per-part cost snapshots in ZAR, calculated line totals and total recorded parts cost; QC issue logs for purchased or incorrectly machined items.
2. Cylindershop: short breakdown reports; batch dimensional QC with multiple cylinder serial numbers and multiple named length measurements per cylinder; searchable serial/inspector filters and CSV export.
3. Boilershop: breakdown reports and QC issue logs; each record requires at least one finding with both a photograph and a comment.
4. Assembly shop: fitment concern records, likely cause, corrective action and suggested design improvements, with photographs.
5. Spray Shop: coating QC report with component descriptions, optional part serial/reference, sandblasting, primer and final-paint thickness in microns, plus findings/photos.

REPORTING
- Existing maintenance breakdown report template and existing spray QC report template are retained in the application.
- New workshop records use the same GSTSA cover-page/report-page styling.
- Each finding photograph and comment is presented on a separate report page.
- Cylinder dimensional QC reports are tabulated.
- Cylinder QC data can be exported as CSV for future analysis.
- Drifter part costs are captured at the time of the breakdown as a historical snapshot. The calculated total includes only parts with a recorded unit cost; labour, machining, transport and other costs are not included unless added separately.

DATA PRESERVATION / UPGRADE
- Main localStorage key retained: maint_tracker_v1.
- Photo IndexedDB database/store retained: maintenance_tracker_photos_v11 / photos.
- Existing equipment, parts, maintenance tasks and QC reports are retained.
- New records are added to workshopRecords, cylinderQcBatches and sprayQcReports in the existing local database.
- Export a JSON backup before updating. Also retain important PDFs separately: photo files are not included in the JSON backup.
- Do not uninstall the app, clear browser data or switch browser profiles during an update.

INSTALL / UPDATE
1. Export a JSON backup from Settings.
2. Extract this ZIP.
3. Upload all eight individual files to the existing GitHub Pages repository root, replacing existing files. Do not upload the ZIP itself or put the files in an extra folder.
4. Commit and wait for GitHub Pages to publish.
5. Refresh and reopen the app in the same browser profile.

IMPORTANT LIMITATIONS
- V3.2 is a single-device local application with one local administrator PIN. It is not yet the multi-workshop online system previously discussed. Data entered on one device does not automatically appear on another device or at Head Office.
- The Project Engineer can access all five workshop modules on this device. Department-specific sub-portals, user accounts, server-side permissions and central synchronisation are future development.
- Offline photos are stored in IndexedDB and are subject to the configured temporary photo-retention period. Export completed PDFs for long-term records.
- The cylinder measurement labels are configurable per reading. GSTSA must define the official measurement names, units, tolerances and acceptance criteria before using these records as formal dimensional acceptance certificates.
- The Spray Shop report records values; it does not invent coating acceptance limits or pass/fail criteria.
- PDF printing uses the browser print dialog. Select A4 portrait if the browser does not retain the setting.
- Automatic email delivery is not provided; the app prepares an email draft and the user attaches the saved PDF.

INITIAL PIN
The existing administrator PIN remains unchanged (default 1234 if never changed). Change it under Settings. It is basic local access control, not strong account security.


V3.2 improvements:
- Workshops are presented as five dedicated sub-tabs: Drifter, Cylindershop, Boilershop, Assembly Shop and Spray Shop. Selecting a tab filters the record list and displays the relevant workshop-specific QC database panels.
- Parts now have a centrally maintained unit cost in the Parts database. Add or edit a part to maintain its current cost in ZAR.
- Drifter breakdown reports retrieve unit costs from the Parts database; users only select parts and enter quantities when drafting a report.
- Breakdown reports retain the unit cost snapshot used when the report was created/last saved, so later part price changes do not rewrite historical report costs.
- Existing localStorage and IndexedDB database identifiers are retained.


V3.3 — SUB-ASSEMBLIES AND PART REVISION CONTROL
- Equipment Types remain the complete / entire assembly definitions.
- Create sub-assemblies under Settings > Equipment Types > Sub-assemblies.
- Assign parts to multiple sub-assemblies from the part form, or manage an equipment type's sub-assembly and add existing/new parts there.
- Part numbers are centrally registered and duplicate part numbers are rejected.
- Part records include revision, active/obsolete status, last updated date, engineering revision history and separate unit-cost history.
- Reports can select the entire assembly or one sub-assembly; the associated parts are loaded automatically.
- Report part number, description, revision and unit cost are snapshotted when saved so future part-register changes do not rewrite historical reports.
- Existing database key (maint_tracker_v1) and photo database/store (maintenance_tracker_photos_v11/photos) are retained.
- V3.3 remains a local, single-device offline-first application; it does not provide multi-user cloud sync.
