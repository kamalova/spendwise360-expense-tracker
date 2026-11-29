# ADR 003: Make browser storage provider selectable

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
A required feature is switching between localStorage and IndexedDB. Users should not lose records merely because they change the active provider.

## Options considered
1. Store a provider setting and switch immediately, leaving data behind.
2. Copy records to the target adapter before changing the saved provider.
3. Use only one storage mechanism.

## Decision
Use a provider preference in localStorage. When the user switches, read all records through the current service, write them to the target repository, and only then update the preference and active repository.

## Consequences
Positive: records are copied before the active provider changes; UI remains storage-agnostic. Negative: switching requires a successful write to the target store; duplicate records may exist in both stores after a successful copy, which is acceptable for this client-side prototype. Production hardening should add transaction-level migration, conflict handling and rollback.
