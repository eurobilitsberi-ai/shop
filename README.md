# Shop Service

Проект интернет-магазина с базовым API на Express и MySQL.

## Команды
- `npm install` — установка зависимостей
- `npm start` — запуск сервера

## Запуск
npm install
npm start

## Структура проекта
- src/ — исходный код
- tools/ — вспомогательные скрипты

## Использование
curl http://localhost:3000/health

## Команда
- Ваше Имя (eurobilitsberi-ai)

## Диаграммы

### Варианты использования
![Use case](docs/diagrams/usecase.png)

### Классы
![Classes](docs/diagrams/classes.png)

### Последовательность
![Sequence](docs/diagrams/sequence.png)

###
## Запуск в Docker
Сборка и запуск контейнеров описаны в [docs/docker.md](docs/docker.md):
- `docker build -t shop-api:0.1.0 .`
- `docker build -f worker/Dockerfile -t shop-worker:0.1.0 .`
- `docker run --rm -d --name shop-api -p 3000:3000 --env-file .env shop-api:0.1.0`
