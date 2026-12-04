# New Khan Mobile development roadmap

## Confirmed project settings
- App name: New Khan Mobile
- Platform target: Android
- Working mode: offline-first
- Currency: PKR
- User model: single admin
- Project: new app, not an upgrade to the older IMEI Finder

## Planned phases
1. Foundation: mobile UI, local database, backup and restore.
2. Inventory: products, mobile models, accessories, IMEI1 records, duplicate checks, Excel import/export.
3. Sales: customer details, cash/bank/credit modes, invoice numbering, PDF/print, stock deduction and sales return.
4. Purchases: supplier invoices, IMEI import, purchase returns, bill-photo OCR with manual review before posting.
5. Accounts: receipts, payments, transfers, customer/supplier ledgers, cash and bank ledgers.
6. Reports: daily/monthly/model-wise/accessory profit, expenses, profit & loss.
7. Backup and release: Google Drive/OneDrive backup, restore, APK packaging and installation testing.

## Safety and correctness rules
- Financial posting must be auditable and should not silently overwrite records.
- OCR suggestions must be reviewed by the admin before posting.
- IMEI1 is the primary device identifier; detect duplicates before import.
- Keep offline functionality as a core requirement.
