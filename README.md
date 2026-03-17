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

Запуск нескольких инстансов приложения через Node.js Cluster API с load balancer.

## Другие команды

| Команда | Описание |
|---------|----------|
| `npm run build` | Сборка проекта (esbuild) |
| `npm run format` | Форматирование кода (Prettier) |
| `npm run lint` | Проверка кода (ESLint) |
| `npm run precommit` | Форматирование и проверка перед коммитом |
| `npm test` | Запуск тестов |
