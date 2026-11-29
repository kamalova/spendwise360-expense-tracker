# Testing and Modifiability Evidence

| Check | Result | Evidence |
|---|---|---|
| `npm test` | Passed | 3 tests passed across 2 test files. The suite covers expense validation, monthly summaries and localStorage create/read/update/delete operations. |
| `npm run build` | Passed | Vite generated the production HTML, CSS and JavaScript in `dist/`. |
| localStorage to IndexedDB | Passed | The student confirmed that the same sample expense descriptions and amounts remained visible after switching in the deployed app. |
| IndexedDB to localStorage | Passed | The student confirmed that the same records remained visible after switching back. |
| Public production URL | Passed | The student confirmed the Netlify app opened in an incognito window without signing in. |
| Full mobile layout and manual UI edit/delete walkthrough | Pending evidence | The checks above cover the storage switch and automated localStorage operations. |

## Modifiability experiment

In Settings, select localStorage, enter sample expenses, and open Overview to see the records. Select IndexedDB in Settings and return to Overview. Select localStorage again and verify the same records. The acceptance measure for this manual check was that expense descriptions and amounts stayed visible after both switches. The student observed that result.

The existing UI changes providers through `useExpenses`, which creates the target adapter via `RepositoryFactory` and copies records through the service before updating the active adapter. Source inspection establishes where the storage decision is made. A separate adapter-addition experiment would be needed to quantify code changes for a new provider.

[Live app](https://spendwise360-expense-tracker.netlify.app/)
