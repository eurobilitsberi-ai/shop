# Changelog

## [0.1.0] - 2026-12-14
### Added
- GET /health route
- GET /version route
- GET /products route
- .editorconfig for consistent code style

### Changed
- Default port is now 4000

## [0.2.0] - 2026-12-15
### Added
- Подключение MySQL (таблицы users, devices, sensors)
- Документация API (OpenAPI + Swagger UI на /docs)
- JSDoc-комментарии к функциям
- Docstring для Python-скрипта

### Changed
- Запросы к устройствам вынесены в модуль src/devices.js
- Обновлён README с полной инструкцией по развёртыванию