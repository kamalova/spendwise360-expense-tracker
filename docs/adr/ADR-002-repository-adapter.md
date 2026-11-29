# ADR 002: Use Repository and Adapter patterns for persistence

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
The project must support localStorage and IndexedDB without changing presentation components or business use cases.

## Options considered
1. Call localStorage directly from React components.
2. Use a repository contract with separate adapters.
3. Use a remote database and backend API.

## Decision
Define an ExpenseRepository contract and implement LocalStorageExpenseRepository and IndexedDBExpenseRepository. The service depends on the contract; RepositoryFactory constructs the selected adapter.

## Consequences
Positive: persistence details are encapsulated; a new adapter can be added behind the same methods; tests can target adapters independently. Negative: both adapters must preserve the same semantics and data shape. A remote backend is outside the assigned scope.
