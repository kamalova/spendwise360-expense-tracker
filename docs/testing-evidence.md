# Testing and Modifiability Evidence

## Automated checks

Run:

```bash
npm install
npm test
npm run build
```

Tests currently included:
- Domain validation rejects a blank description and non-positive amount.
- Monthly summary totals only records in the requested month and groups by category.
- localStorage repository supports create, read, update and delete.

Fill in actual results after executing the commands:

| Check | Actual result | Evidence |
|---|---|---|
| `npm test` | TO BE RUN | Attach terminal screenshot/output |
| `npm run build` | TO BE RUN | Attach terminal screenshot/output |
| Create/edit/delete expense in UI | TO BE VERIFIED | Screenshot or demo timestamp |
| Switch localStorage → IndexedDB | TO BE VERIFIED | Before/after screenshot |
| Switch IndexedDB → localStorage | TO BE VERIFIED | Before/after screenshot |
| Mobile responsive layout | TO BE VERIFIED | Mobile viewport screenshot |

## Modifiability experiment

1. Add at least three sample expenses using localStorage.
2. Record the current provider and number of records.
3. Switch to IndexedDB in Settings.
4. Confirm all records and values remain available.
5. Create, edit and delete a record using IndexedDB.
6. Switch back to localStorage and verify data availability.
7. Record the source files changed to implement or select the adapter.

**Acceptance measure:** switching the active provider should not require modifications to React page components or ExpenseService. Record the exact observed result; do not claim success until manually verified.
