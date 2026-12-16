GSTSA WORKSHOP MANAGEMENT — VERSION 3.9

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

V3.4 — COMPLETE MASTER DATA CSV IMPORT / EXPORT

PURPOSE
Maintain the master equipment and parts register in Excel instead of entering every item manually in the application. The export is a ZIP archive containing four related CSV files. The import is a complete replacement of the master register, not an incremental update.

FILES IN THE MASTER DATA ZIP
1. equipment_types.csv
   - id: permanent equipment type ID; do not change it.
   - name: equipment type name.
2. sub_assemblies.csv
   - id: permanent sub-assembly ID; do not change it.
   - equipment_type_id: must match an id in equipment_types.csv.
   - name: sub-assembly name.
   - created_at: original creation date/time.
3. parts.csv
   - id: permanent part ID; do not change it.
   - part_number: unique part number.
   - description: part description.
   - revision: engineering revision identifier (e.g. A, B, C).
   - unit_cost_zar: current unit cost in ZAR; blank means no cost recorded.
   - status: Active or Obsolete.
   - categories_json: categories stored as a JSON array, e.g. ["Seals","Hydraulic"].
   - created_at / updated_at: part record dates.
   - price_history_json: pricing history stored as a JSON array.
   - revision_history_json: engineering revision history stored as a JSON array.
4. part_assignments.csv
   - assignment_type: equipment_type or sub_assembly.
   - part_id: must match an id in parts.csv.
   - equipment_type_id: populated for equipment_type assignments; otherwise blank.
   - sub_assembly_id: populated for sub_assembly assignments; otherwise blank.
   - A part can be assigned to multiple sub-assemblies. The same part can also be assigned to the complete equipment type.

EXCEL WORKFLOW
1. In Settings, choose Export master data (ZIP).
2. Extract the ZIP to a folder.
3. Open each CSV in Excel. Import as UTF-8 if Excel asks how to interpret the file. Keep the original column headings and all permanent IDs.
4. Edit the required data. Save each file as CSV UTF-8, keeping the exact four filenames.
5. Put all four CSV files in the root of a new ZIP archive. Do not put them inside an extra folder in the ZIP.
6. In Settings, choose Import master data (ZIP) and select the updated ZIP.
7. Review the validation results, counts and warnings. If errors are reported, no data is changed. Correct the CSV files and try again.
8. Confirm Replace master data only after reviewing the preview.

IMPORT RULES AND SAFEGUARDS
- The import replaces equipment types, sub-assemblies, parts and their assignments in full.
- Duplicate equipment type IDs/names, sub-assembly IDs, part IDs or part numbers are rejected.
- Missing required fields, invalid costs/statuses, malformed JSON and invalid relationships are rejected.
- Empty sub-assemblies are allowed. Parts without sub-assembly assignments are allowed. Empty master tables are allowed.
- Existing equipment records, locations, maintenance tasks/reports, breakdown reports and cost snapshots, QC records, workshop records and photo files are not replaced by the master-data import.
- Historical report snapshots are not recalculated when the imported part description, revision or unit cost changes.
- If a part's unit cost changes during import, a price-history entry is added. If its revision changes, an engineering revision-history entry is added. Description/part-number changes without a revision change are flagged for review.
- Before applying a valid import, the application creates a downloadable JSON backup and stores a local pre-import database backup. Keep the downloaded backup in a safe location.
- Successful and rejected imports are listed under Settings > Import history, including validation errors and review warnings.
- The import uses the existing local browser database. It does not synchronise changes to another device or to Head Office.

IMPORTANT EXCEL NOTES
- Do not remove or edit IDs, even if they look like random strings. IDs link parts, equipment types and sub-assemblies.
- Do not change the CSV column headings.
- Do not enter formulas in fields expected to contain plain values. Ensure unit_cost_zar is saved as a numeric value, without an R symbol.
- Keep JSON fields in valid JSON format. For categories_json, use a JSON array such as ["Hydraulic","Seal"].
- Use exact status values Active or Obsolete and exact assignment_type values equipment_type or sub_assembly.
- Excel may reformat dates. Dates are retained as text; avoid changing them unless required.

VERSION / DATA COMPATIBILITY
- APP_VERSION: 3.7.
- Main localStorage key remains maint_tracker_v1.
- Photo IndexedDB database/store remains maintenance_tracker_photos_v11 / photos.
- Existing V3.4 equipment, parts, maintenance and QC data is retained on upgrade.
- Service-worker cache is updated to gstsa-workshop-management-v3-7.
- The import also rejects removal of an equipment type still used by a registered equipment item, or a sub-assembly still referenced by a saved maintenance report. Keep those IDs in the master CSV until the related operational records no longer depend on them.


V3.5 — FOUR-PHASE DRIFTER INSPECTION, BREAKDOWN AND QC REPORTING

The Drifter workshop Breakdown report action now opens a dedicated four-phase report workflow:

1. External inspection — select an equipment-type sub-assembly, load its assigned active parts, and document each component with a completion checkbox, visual inspection, likely root cause / observations, and optional photograph.
2. Breakdown reporting — select a sub-assembly and document individual components after removal. This phase stores its own inspection data, so the same part number can be documented independently in Phase 1 and Phase 2.
3. Assembly QC checklist — five configurable-result checks are presented with Yes / No / N/A / Not checked answers and optional comments. The supplied torque and accumulator requirements are included.
4. Hydraulic performance test — enter percussion frequency, percussion pressure and flow, rotation RPM, rotation pressure and flow, feed pressure, and general comments.

The report uses a phase navigation bar. Moving between phases saves the current phase to the local database. Save as draft stores progress and photographs so the report can be reopened from Workshop records. Completing the final phase creates the combined report preview. Phase 3 and Phase 4 are rendered as two separate tables on the same report page.

Photographs are stored in the existing IndexedDB photo store and remain subject to the configured photo-retention policy. Existing V3.4 data keys, workshop records, master-data import/export, maintenance reports and historical records are preserved.

IMPORTANT: This is still a local, single-device PWA. Drafts and photos are stored in the browser profile on the device and are not synchronised to other devices. Export a full application backup regularly.

V3.5 validation performed for this release:
- JavaScript syntax validation with Node.js.
- Headless Chromium workflow test using sample equipment, two sub-assemblies and repeated part numbers across Phase 1 and Phase 2; navigated through all four phases, saved a draft, reopened it, completed it, and confirmed the PDF preview contains two QC tables on the same page. No JavaScript page errors occurred.
- ZIP archive integrity validation.
- Static checks of the four-phase workflow, report archive routing, phase-specific inspection storage, photo-store reuse and report print layout.
- Mobile device interaction, real camera/gallery capture, and physical A4 print testing have not been performed.


V3.6 — SEARCHABLE COMPONENT CHECKLIST FOR DRIFTER PHASES 1 AND 2

- Replaced the long component input-card list with a compact checklist.
- Each checklist row shows only part number, description and completion status.
- Selecting a component opens its inspection editor.
- Confirm inspection saves the details, marks the component complete and returns to the checklist.
- Completed components are highlighted in green; pending components remain visually distinct.
- A search field filters by part number or description.
- A progress count, percentage and progress bar show completed components against the selected sub-assembly total.
- Completed components can be reopened and reconfirmed or edited.
- Save without completing keeps a partial component inspection pending.
- Phase 1 and Phase 2 maintain independent inspection records, including when the same part number appears in both.
- Existing localStorage and IndexedDB identifiers are unchanged.

V3.6 validation performed:
- JavaScript syntax check.
- ZIP archive integrity check.
- Static checks for checklist navigation, search, progress, confirm, partial save and independent phase data.
- Live browser/mobile interaction testing is not claimed.


V3.7 — DRIFTER BREAKDOWN COVER DETAILS
- Added eight optional report fields: breakdown location, rigg number, hours from last service, accumulative hours, last service date on rigg, previous strip and inspection date, strip and inspection completed by, and report drafted by.
- Values are saved with the maintenance task and restored when a draft is reopened or an existing report is edited.
- The report cover displays populated values in a dedicated Breakdown and Service Information table; empty fields are omitted.
- Main localStorage key and IndexedDB photo database identifiers are unchanged.
- Service-worker cache updated to gstsa-workshop-management-v3-7.

V3.7 validation performed: JavaScript syntax check, ZIP integrity check, and static checks for form fields, draft persistence, report-cover output, and version/cache references. Physical mobile and print-preview testing has not been performed.


V3.9 — CORRECTED DRIFTER BREAKDOWN REPORT WORKFLOW

The eight breakdown and service information fields have been moved out of the general Maintenance Task Report and into the dedicated Drifter Breakdown Report as the new Phase 1. The Drifter report now has five phases:

1. Breakdown & service information — breakdown location, rigg number, hours from last service, accumulative hours, last service date on rigg, previous strip and inspection date, person who completed strip and inspection, and report drafter.
2. External inspection — existing component checklist and inspection records.
3. Component breakdown inspection — existing post-removal component checklist and independent inspection records.
4. Assembly QC checklist — existing assembly torque and accumulator checks.
5. Hydraulic performance test — existing test-bench measurements and comments.

The information is saved with the Drifter Breakdown Report, retained when saving/resuming drafts, and included as a dedicated Phase 1 section in the generated Drifter report. The general Maintenance Task Report no longer displays these fields.

Existing Drifter reports created under the previous four-phase structure are migrated locally when the app loads. Their external inspection, component breakdown inspection, assembly QC and hydraulic test data are retained and shifted to Phases 2–5. The migration keeps the existing localStorage and IndexedDB database identifiers unchanged.

V3.9 implementation checks: JavaScript syntax check and ZIP integrity check. A full browser/device workflow and physical print-preview test have not been performed.


V3.9 — CYLINDERSHOP EQUIPMENT-TYPE AND MEASUREMENT TEMPLATES
- Added a Cylindershop QC setup section in Settings.
- Assign one existing equipment type to the Cylindershop.
- Configure reusable measurement points for each sub-assembly belonging to that equipment type.
- New cylinder QC batches use the configured equipment type and allow selection of its sub-assembly.
- Preset measurement descriptions and units populate each cylinder's measurement list automatically. Readings remain entered per cylinder; extra measurements can still be added.
- QC batches retain equipment type and sub-assembly identifiers/names for historical reporting. Existing cylinder QC records and measurements are preserved.
- Database and photo-storage identifiers remain unchanged.

V3.9 implementation checks: JavaScript syntax and ZIP integrity checks. Full browser/device and print-preview testing have not been performed.
