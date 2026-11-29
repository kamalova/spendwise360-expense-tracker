# SpendWise 360: An Adaptive Personal Finance and Expense Intelligence System

**CMPS 570 – Software Architecture**  
**Project 13 – Layered Expense Tracker**  
**Student:** Nurgul Kurbanali kyzy — 2006060  
**Date:** November 28, 2026

## 1. Introduction and project overview

SpendWise 360 is a responsive, client-side personal expense management application. It allows a user to record expenses, assign categories and dates, edit or remove records, review monthly spending totals and category breakdowns, search and filter transactions, and export records to CSV. The application supports two browser persistence options: localStorage and IndexedDB.

The main architectural quality attribute is **Modifiability**. The design aims to localize changes to persistence implementations so that replacing or extending storage does not require changes to presentation components or expense use cases.

The application is intentionally scoped as a single-page web application. It does not implement user accounts, payments, a custom backend, bank connections or cloud synchronization.

## 2. Requirements

### 2.1 Functional requirements

1. Create an expense with description, amount, category, date and optional notes.
2. Edit an existing expense.
3. Delete an expense after user confirmation.
4. Display monthly expense total, transaction count and average transaction amount.
5. Group monthly spending by category.
6. Search transactions and filter by category.
7. Export expense records as a CSV file.
8. Select localStorage or IndexedDB as the active repository.
9. Copy records to the target repository before completing a storage-provider switch.

### 2.2 Non-functional requirements

- **Modifiability:** persistence changes should be isolated behind a repository contract.
- **Usability:** common expense operations should be available through a responsive interface.
- **Reliability:** invalid expense data should be rejected with actionable validation messages.
- **Portability:** the app should run in a modern browser without a custom server.
- **Testability:** domain calculations and repository operations should be independently testable.

## 3. Quality-attribute scenarios

### Scenario 1 — Replace the persistence provider

- **Source:** Developer.
- **Stimulus:** A requirement changes the application from localStorage to IndexedDB.
- **Environment:** During planned development, with the application available.
- **Artifact:** Repository implementation and repository factory.
- **Response:** Add or select the IndexedDB adapter while preserving the repository interface; presentation components and ExpenseService remain unchanged.
- **Response measure:** No edits to files under `src/presentation` or `src/services` are required to add the adapter. Both adapters expose the same four operations: `list`, `save`, `remove` and `clear`.

### Scenario 2 — Add a new expense category

- **Source:** Product owner.
- **Stimulus:** A new expense category is requested.
- **Environment:** During normal development.
- **Artifact:** Category definitions and category-dependent presentation.
- **Response:** Add the category to the central category catalogue and color mapping; the form and category breakdown consume the shared catalogue.
- **Response measure:** The category is available in the form and summary without changing repository implementations or service persistence code.

### Scenario 3 — Change monthly summary rules

- **Source:** Product owner.
- **Stimulus:** The monthly summary must include a new calculation or grouping rule.
- **Environment:** During planned maintenance.
- **Artifact:** Domain summary function and service method.
- **Response:** Update the pure domain calculation while keeping the React components and storage adapters independent of the calculation details.
- **Response measure:** Domain tests verify the new result; no storage adapter changes are required.

## 4. Architecture and design

### 4.1 Context view

The user interacts with the SpendWise 360 React single-page application through a web browser. The application reads and writes expense records using browser storage. The app does not send expense records to a remote server.

### 4.2 Component view

The Presentation layer contains the React interface and `useExpenses` hook. The hook invokes `ExpenseService` and manages loading, error and expense state.

The Service layer contains `ExpenseService`, which implements create, update, delete, list and summary use cases. It validates input and calls the repository abstraction.

The Repository layer defines the `ExpenseRepository` contract and provides two adapters: `LocalStorageExpenseRepository` and `IndexedDBExpenseRepository`. `RepositoryFactory` creates the selected adapter.

The Domain module contains pure validation, normalization and monthly summary functions. This keeps business rules separate from rendering and storage.

### 4.3 Deployment view

The app is built into static HTML, CSS and JavaScript assets and deployed to [Netlify](https://spendwise360-expense-tracker.netlify.app/). A user's browser downloads and executes the app. Expense data remains in that browser's localStorage or IndexedDB. Hosting serves the application files but does not store expense records.

See `architecture-views.md` for Mermaid diagrams.

## 5. Architecture decisions and tactics

Three ADRs record the major decisions:
- ADR-001 selects a layered architecture to separate responsibilities.
- ADR-002 selects Repository and Adapter patterns to isolate storage technology.
- ADR-003 specifies a copy-before-switch approach for changing browser storage.

The primary tactics are information hiding, separation of concerns, dependency inversion through a stable repository interface, and localization of change. Pure domain functions also improve testability and reduce coupling.

## 6. Implementation and verification

The application is implemented with React and Vite. Recharts provides a category spending visualization; Lucide React provides interface icons; the `idb` library wraps IndexedDB. Vitest and Testing Library support automated tests.

The automated tests cover expense validation, monthly summary calculations and localStorage repository create/read/update/delete behavior. Run `npm test` and `npm run build` to verify the current source.

### Modifiability evaluation

The storage-switch test was performed in the deployed app using sample expenses. Starting with localStorage, the records were checked after switching to IndexedDB and again after switching back to localStorage. The same expense descriptions and amounts remained visible after both switches. Both directions met the runtime acceptance measure: records remained available after changing the active provider.

Source inspection showed that the hook selects the target via RepositoryFactory and calls the existing service to copy records before switching. Both storage adapters implement the same contract. The runtime check exercises the existing adapters. A separate adapter-addition experiment would be needed to measure the number of files changed for a new provider.

The local automated suite passed all three tests across two test files. The production build succeeded. The checks cover validation, monthly summaries and localStorage operations. The IndexedDB switching result comes from the manual check.

## 7. Limitations and future work

The current application is a local browser prototype. Data is not encrypted, synchronized or backed up automatically. Clearing browser storage can remove records. The current migration copies records but is not a fully transactional cross-database migration. Future improvements could include robust migration verification, duplicate conflict resolution, automated IndexedDB tests, configurable budgets, import/backup, accessibility auditing and more detailed spending trends.

## 8. Conclusion

SpendWise 360 demonstrates a layered architecture in which UI, use cases, domain rules and persistence are separated. A repository contract and interchangeable browser-storage adapters support the central modifiability goal. The manual storage-switch experiment confirmed that existing records remained visible after switching in both directions.
