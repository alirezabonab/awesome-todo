# Awesome Todo

A minimal TypeScript monorepo for demonstrating Codex workflows: code generation, review, Git integration, PR creation, and iterative changes.

## Stack

- Yarn workspaces
- NestJS API with an in-memory todo store
- DTO classes using `class-validator`
- Swagger docs at `http://localhost:4001/docs`
- React + Vite frontend

## Getting Started

```bash
yarn install
yarn start:dev
```

The root `start:dev` script starts both apps:

- API: `http://localhost:4001/api/todos`
- Swagger: `http://localhost:4001/docs`
- Web: `http://localhost:5173`

The API stores todos in memory, so data resets when the backend restarts.
