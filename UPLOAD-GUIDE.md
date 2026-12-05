# Upload guide — v4
1. Open the live app and download a fresh JSON backup first.
2. Extract this ZIP on your phone.
3. In GitHub repository → Code → Add file → Upload files.
4. Replace these five files: `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`.
5. Commit to `main` and wait for the green Pages deployment tick.
6. Reopen the app. Do not clear browser site data/storage.
The database name remains NewKhanMobileDB and upgrade version is 3; previous records are retained. Never upload backup JSON or real shop data to GitHub.

## v5 notes
Before updating, download a fresh JSON backup. Replace the same five app files. Database schema version is unchanged; do not clear browser site data. After deployment, reload the app and verify product rate autofill and invoice balance display.

## v6
Replace the same five app files after downloading a fresh backup. Do not clear browser storage. The service-worker cache name changes to refresh the app code.

## v7 Sale invoice layout
Replace the same five app files after taking a fresh JSON backup. No database schema change. The sale screen now supports multi-item invoices and prints the Sale Invoice heading at the top.


## Version 8 upload
1. Download a fresh JSON backup in the current app first.
2. Extract this ZIP.
3. Replace `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, and `sw.js` in the GitHub repository root.
4. Commit changes and wait for the Pages workflow green tick.
5. Reopen the app and refresh. Do not clear browser/site data. The database name and version remain unchanged.


## Version 9 update
- Purchase invoice supports inline new-product creation, supplier/party selection, generated purchase invoice numbers, and saved invoice preview/print.
- Purchase CSV import is available using columns: productName, qty, rate, saleRate, discountPct, discountRs. Export the Excel sheet as CSV UTF-8 first.
- Sales saved invoices now have Preview / Print actions. Existing IndexedDB records are retained; do not clear browser site data.


## Version 10 corrections
- Discount (PKR) is per unit and multiplies by quantity in sale and purchase: Qty 2 × Rs 50 = Rs 100.
- Customer and supplier ledgers use saved party dropdowns, opening balances, sales/purchases, returns, receipts and payments.
- Purchase import and Import/Export tools accept .xlsx and .csv. XLSX is parsed in-browser; no server upload.
- Same IndexedDB database and version 3; do not clear browser data. Download backup before replacing the five app files.
