# NODEJS_2026Q1_crud_api

## Requirements

- Node.js **24.10.0** or newer

## Installation

```bash
npm install
```

Copy `.env.example` to `.env` and adjust variables if needed (see `.env.example` for `PORT`, `HOST`, and optional cluster settings).

## Running the application

### Development

```bash
npm run start:dev
```

Runs the app with `tsx watch` (hot reload on file changes).

### Production

```bash
npm run start:prod
```

Builds the project with esbuild and runs the bundled `build/index.js`.

### Horizontal scaling (multi-instance)

```bash
npm run start:multi
```

Starts the app with the Node.js **Cluster** API: a **load balancer** listens on `PORT` from `.env`; Fastify workers listen on **`PORT+1`, `PORT+2`, …**; incoming requests are distributed in **round-robin** across workers.

## Other commands

| Command | Description |
|---------|-------------|
| `npm run build` | Build the project (esbuild) |
| `npm run format` | Format code (Prettier) |
| `npm run lint` | Lint code (ESLint) |
| `npm run precommit` | Format and lint (pre-commit helper) |
| `npm test` | Run tests |
