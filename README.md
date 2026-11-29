# SpendWise 360

**An Adaptive Personal Finance and Expense Intelligence System** — CMPS 570 Software Architecture, Project 13.

SpendWise 360 is a responsive, browser-based expense tracker. It supports creating, editing, deleting, searching and filtering expenses; monthly totals and category summaries; CSV export; and switching between localStorage and IndexedDB persistence.

## Architecture

The application uses a layered architecture:
- **Presentation** (`src/presentation`): React UI and state hook. It calls the service API and does not access browser storage directly.
- **Service** (`src/services`): validation orchestration, expense use cases and monthly summaries.
- **Repository** (`src/repositories`): a common repository contract with localStorage and IndexedDB adapters. `RepositoryFactory` selects an adapter.
- **Domain** (`src/domain`): expense validation, normalization, category definitions and pure summary calculations.

The primary quality attribute is **Modifiability**. The UI depends on `ExpenseService`; the service depends on a repository contract; concrete persistence details are isolated in adapters. This allows storage implementations to be replaced without changing UI components.

[Open the live app](https://spendwise360-expense-tracker.netlify.app/)

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Test and build

```bash
npm test
npm run build
npm run preview
```

## Storage and data

The default provider is localStorage. Use **Settings → Storage provider** to switch to IndexedDB. The switch copies existing records to the selected provider before changing the active provider. Data remains in the current browser and is not synchronized across devices. Export a CSV backup before clearing browser data.

## Deploy

1. Push this repository to GitHub.
2. Import the repository into Vercel or Netlify.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy and verify the public URL.

For GitHub Pages, configure the Vite base path to match the repository name before deploying.

## Project documentation

- [Final architecture report (PDF)](docs/SpendWise-360-Architecture-Report.pdf) and its [Markdown source](docs/architecture-report.md).
- `docs/architecture-views.md` — context, component and deployment diagrams.
- `docs/adr/` — architecture decision records.
- `docs/testing-evidence.md` — test results and storage-switch evidence.

## Tools and assistance

The project uses JavaScript, React, Vite, Recharts, Lucide React, idb, and Vitest. Testing Library is configured for UI test setup. ChatGPT assisted with project scaffolding, documentation, and GitHub setup.

## Scope and limitations

This is a client-side educational application. It does not provide accounts, a server, cloud synchronization, bank integration, financial advice or encryption of locally stored expense records. Do not enter sensitive financial credentials or payment-card details.

## License

MIT. See `LICENSE`.
