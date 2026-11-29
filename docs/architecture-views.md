# SpendWise 360 — Architecture Views

## 1. Context view

```mermaid
flowchart LR
  U[User] -->|Manage expenses, view summaries| A[SpendWise 360 React SPA]
  A -->|Read/write expense records| B[(Browser storage)]
  B --- L[localStorage adapter]
  B --- I[IndexedDB adapter]
```

The user interacts with the SPA through a browser. The application persists data locally through one selected repository adapter. No application server or external financial API is required.

## 2. Component view

```mermaid
flowchart TB
  subgraph Presentation
    UI[React pages and components]
    Hook[useExpenses state hook]
  end
  subgraph Service
    ES[ExpenseService]
  end
  subgraph Repository
    Port[ExpenseRepository contract]
    Factory[RepositoryFactory]
    LS[LocalStorageExpenseRepository]
    IDB[IndexedDBExpenseRepository]
  end
  subgraph Domain
    Rules[Validation and summary functions]
  end
  UI --> Hook --> ES
  ES --> Rules
  ES --> Port
  Factory --> LS
  Factory --> IDB
  LS -.implements.-> Port
  IDB -.implements.-> Port
```

Dependency direction: Presentation → Service → Repository abstraction. The concrete adapters implement the same repository contract. The domain functions are pure and independently testable.

## 3. Deployment view

```mermaid
flowchart TB
  subgraph Hosting[Static web host: Vercel / Netlify]
    Assets[HTML, CSS, JavaScript bundles]
  end
  Browser[User browser]
  subgraph Runtime[Browser runtime]
    React[React SPA]
    LS[(localStorage)]
    IDB[(IndexedDB)]
  end
  Assets -->|HTTPS delivery| Browser
  Browser --> React
  React --> LS
  React --> IDB
```

The production deployment is a static frontend. Expense records are stored in the user's browser profile. Hosting delivers application assets but does not receive expense records.

## Architectural tactics supporting modifiability

- **Encapsulation:** storage-specific code is isolated in repository adapters.
- **Depend on abstraction:** ExpenseService uses the repository contract rather than browser APIs.
- **Localize changes:** selecting a different storage provider is handled by RepositoryFactory and the provider setting.
- **Keep domain logic pure:** validation and summary calculations are separate from UI and persistence.
- **Stable interface:** both adapters expose `list`, `save`, `remove` and `clear`.
