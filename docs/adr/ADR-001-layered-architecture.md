# ADR 001: Adopt a layered architecture

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
SpendWise 360 must demonstrate modifiability. UI behavior, business rules and browser persistence should be changeable with limited impact on other parts of the application.

## Options considered
1. Single-component application with UI and storage mixed together.
2. Layered architecture with Presentation, Service and Repository responsibilities.
3. Microservices with separate deployed services.

## Decision
Use a three-layer client-side architecture: Presentation, Service and Repository. Keep reusable domain calculations in a separate domain module.

## Consequences
Positive: responsibilities are explicit; service logic can be tested without rendering React; storage adapters can be replaced behind a stable contract. Negative: more files and interfaces are required for a small application. Microservices were rejected as unnecessary for a client-only project.
