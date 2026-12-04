# New Khan Mobile — Update v2

## Data preservation
Uses the existing IndexedDB name `NewKhanMobileDB` and upgrades database version 1 to 2. It does not clear or recreate existing stores (`products`, `customers`, `sales`, `purchases`, `expenses`). It adds `suppliers`, `imeis`, `receipts`, and `payments` stores. Download a fresh backup before updating.

## Features
- Product and opening stock records
- Customer and supplier records
- Product-linked purchases increase product quantity
- Product-linked sales check and reduce quantity
- Optional IMEI1 validation on sales and status update to sold
- IMEI1 register, duplicate prevention and search
- Customer receipts and supplier payments
- Expenses
- Basic estimated P&L for linked sales
- Printable sale invoice
- JSON backup and restore for old and new stores

## Limitations
Old starter sales/purchases are retained but treated as legacy and excluded from stock/P&L. IMEI register entries do not automatically alter product quantity; record purchases separately. This is a prototype, not full double-entry accounting. No cloud backup, OCR, Excel import, returns, tax module or authentication yet. IndexedDB is local to this browser profile. Never upload real customer data, IMEIs or backup JSON to the public repository.
