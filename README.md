# NODEJS_2026Q1_crud_api

## Запуск приложения

### Разработка (development)

```bash
npm run start:dev
```

Запуск с `ts-node-dev` в режиме hot reload.

### Production

```bash
npm run start:prod
```

Сборка проекта и запуск собранного файла.

### Горизонтальное масштабирование (multi)

```bash
npm run start:multi
```

Запуск через Node.js Cluster API: **load balancer** на `PORT` из `.env`, воркеры Fastify на **`PORT+1`, `PORT+2`, …**; балансировка запросов **round-robin** между воркерами.

## Другие команды

| Команда | Описание |
|---------|----------|
| `npm run build` | Сборка проекта (esbuild) |
| `npm run format` | Форматирование кода (Prettier) |
| `npm run lint` | Проверка кода (ESLint) |
| `npm run precommit` | Форматирование и проверка перед коммитом |
| `npm test` | Запуск тестов |
