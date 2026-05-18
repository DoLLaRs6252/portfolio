# AGENTS.md

## Project Overview

This project is built with:

- Next.js
- TypeScript
- App Router
- TailwindCSS

The codebase should prioritize:

- readability
- maintainability
- scalability
- SOLID principles

---

# General Rules

- Always prefer TypeScript strict typing
- Avoid using `any`
- Keep functions small and focused
- Prefer composition over inheritance
- Do not create giant components
- Business logic must not live inside UI components
- Reusable logic should be extracted into hooks, services, or utilities

---

# Architecture Rules

## App Router

- Use App Router only
- Never use Pages Router
- Prefer Server Components
- Use Client Components only when interactivity is required

## Folder Responsibilities

### app/

Routing layer only.

Do not place heavy business logic here.

### components/

Reusable UI components only.

Components should:

- be presentational
- avoid direct API calls
- avoid database access

### services/

Contains business logic and external API communication.

### lib/

Shared utilities and helper functions.

### hooks/

Reusable React hooks only.

---

# Styling Rules

- Use TailwindCSS
- Avoid inline styles
- Reuse utility patterns
- Keep className readable
- Extract repeated UI patterns into components

---

# State Management

- Prefer local state first
- Avoid unnecessary global state
- Use Zustand for shared client state if needed
- Avoid deep prop drilling

---

# Data Fetching

- Server Components should fetch data when possible
- Avoid fetching inside deeply nested client components
- Keep API calls centralized


---

# TypeScript Rules

- Use explicit return types for exported functions
- Prefer union types over enums when possible
- Avoid type assertions unless necessary
- Prefer inferred local types when readable

---

# Testing Rules

- Test behavior over implementation details
- Prefer React Testing Library for component tests
- Mock external dependencies only
- Keep tests readable and maintainable
- Use Arrange / Act / Assert structure
- Prefer meaningful assertions over snapshots
- Test business logic separately from UI components
