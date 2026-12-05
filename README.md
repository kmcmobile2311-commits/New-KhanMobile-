# New Khan Mobile — Update v3
Same IndexedDB database name, upgraded to version 3. Existing records in all earlier stores are retained; new stores are added for returns and transfers.
### Added
- Customer and supplier ledger view (based on recorded sales/purchases, returns, receipts and payments)
- Cash-to-bank / bank-to-cash transfer register
- Sales returns and purchase returns with stock adjustment
- CSV product import/export and IMEI1 import/export
- Backup now includes v3 stores
### CSV formats
Products: `name,category,qty,cost,price`
IMEI1: `productName,imei,supplier,cost`
Use UTF-8 CSV with a header row. Product names must match exactly for IMEI import. Duplicate IMEI1 values are skipped.
### Important
- Back up before replacing files. Do not clear browser site data.
- Old unlinked sales/purchases remain preserved but are not included in linked ledger/P&L.
- This remains a local offline prototype. OCR, cloud backup, full double-entry accounting, tax, bank reconciliation, payroll, multi-item invoices, and audit-grade controls are not included yet.
- Do not put real customer data, IMEIs or backups in the public GitHub repository.

## Update v4 — Item discounts
Sales and purchase entry now support both `Item discount (%)` and `Item discount (PKR)` per line. Calculation: gross = quantity × rate; percentage discount is calculated on gross; fixed PKR discount is then subtracted; net total is saved to the transaction. Combined discounts cannot exceed gross. Sales invoice print shows gross, discount percentage/amount, fixed discount and net total. Database name and IndexedDB version remain unchanged, so existing records are retained.

## Update v5 — Rate autofill, discount visibility, customer balance
- Purchase product selection fills saved purchase cost and saved sale rate automatically.
- Saving a purchase updates the product's purchase cost and sale rate.
- Sales product selection fills saved sale rate automatically.
- Discount percentage and PKR discount fields are explicit, visible, and included in the invoice.
- Customer records support opening balance. Sale invoice displays previous balance, current invoice, payment mode, and balance due. Cash/Bank sale is treated as fully paid for the current invoice; Credit adds the invoice to outstanding.
- Existing customers without openingBalance are treated as having 0 opening balance; existing sales and receipts are included in calculated previous balance.
- IndexedDB schema version is unchanged; existing records are preserved.

## Update v6 — rate autofill fix
- Uses explicit form query selectors for product, purchase rate and sale rate controls.
- Matches product IDs as strings to avoid numeric/string mismatch.
- Reads both current and compatibility rate property names.
- Purchase save writes cost/purchaseRate and price/saleRate fields.
- IndexedDB schema remains version 3; existing data is retained.

## Update v7 — Sale invoice layout and multi-item cart
- Sale Invoice is the heading at the top of the sale screen and at the top of the printed invoice.
- Customer, optional billing name, phone, Credit/Cash selector and party balance appear above billed items.
- Supports multiple billed items in one invoice, with quantity, auto-filled sale rate, item percentage discount and fixed PKR discount.
- Billed item cards show subtotal, discount percentage/amount and net item total.
- Invoice totals show discount, tax (currently zero), total quantity, subtotal, invoice total, previous balance, paid now and closing party balance.
- Cash mode treats current invoice as paid; Credit mode adds it to outstanding.
- IndexedDB schema remains unchanged; existing records are preserved.


## Version 8 — Vepaar-inspired interface
- Reworked the home dashboard, bottom navigation, item catalog cards and menu to match the supplied Vepaar screenshots' general layout and color language.
- Kept the existing IndexedDB database name and schema version (3); existing local records are not intentionally cleared or migrated.
- Existing business modules remain available from Menu.
- This is an original interface inspired by the supplied screenshots, not a copy of Vepaar's proprietary app or assets.


## Version 9 update
- Purchase invoice supports inline new-product creation, supplier/party selection, generated purchase invoice numbers, and saved invoice preview/print.
- Purchase CSV import is available using columns: productName, qty, rate, saleRate, discountPct, discountRs. Export the Excel sheet as CSV UTF-8 first.
- Sales saved invoices now have Preview / Print actions. Existing IndexedDB records are retained; do not clear browser site data.


## Update v10 — Discount quantity, ledgers and Excel
- Fixed Rs discount to apply per unit × quantity. Example: Qty 2 × Rs 50 = Rs 100 discount.
- Added customer/supplier ledger dropdown and opening balance handling.
- Added native offline XLSX workbook reading for purchase import and general product/IMEI import, alongside CSV.
- Existing IndexedDB database name and version remain unchanged; no records are cleared.
