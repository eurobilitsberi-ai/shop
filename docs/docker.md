# Запуск проекта в Docker

## Установка Docker Engine (Ubuntu)
Устанавливается из официального репозитория Docker (`docker-ce`, `docker-ce-cli`, `containerd.io`, `docker-buildx-plugin`, `docker-compose-plugin`) с добавлением пользователя в группу `docker`.

## Сборка образов
- API и фронтенд: `docker build -t shop-api:0.1.0 .`
- Python CLI-воркер: `docker build -f worker/Dockerfile -t shop-worker:0.1.0 .`

## Запуск и переменные окружения
Для запуска API передаётся файл `.env` (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`):
- `docker run --rm -d --name shop-api -p 3000:3000 --env-file .env shop-api:0.1.0`
- `docker run --rm --env-file .env shop-worker:0.1.0`
