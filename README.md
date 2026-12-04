# New Khan Mobile

Offline-first starter project for New Khan Mobile Traders. Currency is PKR.

## Current starter features
- Mobile-friendly dashboard
- Local IndexedDB storage for products, customers, sales entries, purchase entries and expenses
- Basic product stock totals
- JSON backup download and restore
- Service worker cache for offline app shell

## Important
This is an initial starter build, not the completed accounting system. It does not yet include production invoice printing, IMEI Excel import, stock deduction logic, customer/supplier ledgers, profit & loss, OCR bill scanning, or cloud backup. Those are planned development stages.

## Run / test
A service worker needs HTTPS or localhost. Upload the project to a GitHub repository, then enable GitHub Pages:
1. Open repository Settings.
2. Open Pages.
3. Under Build and deployment choose Deploy from a branch.
4. Select `main` and `/ (root)`, then Save.
5. Open the generated HTTPS Pages URL on Android Chrome.
6. Open the app once while online; after caching, the app shell can load offline.

## Upload from Android browser
1. Open the repository on github.com.
2. Tap **Add file** then **Upload files**.
3. Upload the contents of this ZIP (not the ZIP file itself): `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, `README.md`, and the `docs` folder.
4. Commit changes to the `main` branch.

## Data safety
Data is saved in the browser's local storage database on that device and browser profile. Clearing browser data can erase it. Download JSON backups regularly. This starter has no login/security layer and should not be used for real financial records until the remaining modules and safeguards are implemented.
