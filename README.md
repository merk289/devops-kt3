# devops-kt3

[![CI/CD](https://github.com/merk289/devops-kt3/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/merk289/devops-kt3/actions/workflows/ci-cd.yml)

Приложение на встроенном модуле Node.js `http`. Для запуска серверу не нужны база данных и внешние пакеты.

| Запрос | Код | Тело ответа |
| --- | --- | --- |
| `GET /` | 200 | `KT3 App` |
| `GET /health` | 200 | `{"status":"ok"}` |

## Локальный запуск

В CI используется Node.js 20. Для ESLint нужна версия 20.19 или новее в этой ветке.

```sh
npm ci
npm run lint
npm test
npm start
```

Сервер слушает [localhost:3000](http://localhost:3000). Порт задаётся переменной `PORT`.

Jest запускает два юнит-теста обработчика. Чтобы дополнительно проверить подключение к PostgreSQL, задайте `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD` и `PGDATABASE` перед запуском `npm test`. Без `PGHOST` проверка БД пропускается.

## Docker

```sh
docker build -t devops-kt3 .
docker run --rm -p 3000:3000 devops-kt3
```

## CI/CD

[Workflow](.github/workflows/ci-cd.yml) запускается при push в `develop` и `main`, а также для pull request в эти ветки.

1. `lint` устанавливает зависимости из lock-файла и запускает ESLint.
2. После успешного `lint` задача `test` дожидается готовности PostgreSQL 16 и запускает Jest. Тест БД проверяет имя текущей базы запросом SQL.
3. Только при push в `main` после успешного `test` задача `build-and-push` публикует `ghcr.io/merk289/devops-kt3` с тегами `latest` и полным SHA коммита. Затем запускает контейнер из опубликованного образа и проверяет оба маршрута.

Изменения проходят через PR из `feature/kt3` в `develop`, затем из `develop` в `main`. Для слияния в `main` обязательны успешные проверки `lint` и `test`.
