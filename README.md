# RandomuserAngular

Учебное приложение на Angular: получает случайных пользователей из [Random User API](https://randomuser.me/), сохраняет их в NgRx Store и отображает карточки с фотографией, контактами и адресом.

## Технологии

- Angular 22 и TypeScript 6.
- Angular HttpClient — запросы к API.
- RxJS 7 — обработка асинхронного ответа.
- NgRx Store 22 — состояние пользователей.
- Обычный CSS — оформление и прокрутка списка внутри панели.

## Требования

- Node.js: `^22.22.3`, `^24.15.0` или `>=26.0.0` — поддерживаемые диапазоны из установленного Angular 22.
- npm: в `package.json` указан `11.20.0`.
- Браузер и доступ к интернету для загрузки пользователей и фотографий.

Локальная сборка проверялась с Node.js `26.13.0` и npm `11.20.0`.

Собственный backend, база данных, Docker, API-ключи и файл `.env` для текущей реализации не нужны. Запросы отправляются из браузера напрямую во внешний API.

## Запуск

Открой терминал в корне проекта — в каталоге с `package.json`.

Установи зависимости из `package-lock.json`:

```sh
npm ci
```

Запусти сервер разработки:

```sh
npm start
```

Открой [http://localhost:4200/](http://localhost:4200/) и нажми **«Загрузить пользователей»**. Один запрос загружает 10 человек. Повторное нажатие заменяет текущий список новой подборкой.

Изменения исходников автоматически подхватываются сервером разработки. Остановка сервера — `Ctrl+C`.

Если порт занят:

```sh
npm start -- --port 4300
```

В этом случае адрес приложения — `http://localhost:4300/`.

### Windows PowerShell

Если PowerShell сообщает, что выполнение `npm.ps1` запрещено, используй `npm.cmd` без изменения политики выполнения:

```powershell
npm.cmd ci
npm.cmd start
```

Глобально устанавливать Angular CLI не требуется: npm-скрипты используют локальную версию из зависимостей проекта.

## Структура проекта

```text
public/                         Статические файлы
src/
├── index.html                  HTML-оболочка с <app-root>
├── main.ts                     Запуск Angular-приложения
├── styles.css                  Глобальные стили
└── app/
    ├── app.ts                  Корневой компонент
    ├── app.html                Разметка корневого компонента
    ├── app.css                 Фон страницы и центрирование панели
    ├── app.config.ts           Регистрация HttpClient, Store и Router
    ├── app.routes.ts           Маршруты; пока список пустой
    ├── app.spec.ts             Тесты корневого компонента
    ├── card-wrapper/
    │   ├── card-wrapper.ts     Загрузка и отправка данных в Store
    │   ├── card-wrapper.html   Панель, счётчик и кнопка загрузки
    │   └── card-wrapper.css    Размеры и оформление панели
    └── users/
        ├── user.service.ts     HTTP-запрос и извлечение results из ответа
        ├── users.store.ts      Начальное состояние, action, reducer и selector
        ├── user-list/
        │   ├── user-list.ts    Чтение пользователей из Store
        │   ├── user-list.html  Цикл @for и передача пользователя в карточку
        │   └── user-list.css   Прокрутка и расположение карточек
        └── user-card/
            ├── user-card.ts    Приём пользователя через input
            ├── user-card.html Отображение данных пользователя
            └── user-card.css  Оформление одной карточки

angular.json                    Настройки сборки, сервера и тестов
package.json                    Зависимости и команды
package-lock.json               Зафиксированные версии зависимостей
tsconfig*.json                  Настройки TypeScript и Angular-компилятора
```

## Как проходят данные

```text
Кнопка в CardWrapper
  → UserService.getUsers()
  → GET https://randomuser.me/api/?results=10
  → извлечение массива response.results
  → dispatch(setUsers({ users }))
  → usersReducer обновляет state.users
  → UserList читает selectUsers через store.selectSignal()
  → UserCard получает один объект через [user]="user"
```

Запрос сейчас выполняется по подписке в `CardWrapper`; NgRx Effects в проекте не подключён. Состояние хранится в памяти и сбрасывается при перезагрузке страницы. Ошибки загрузки выводятся в консоль браузера.

Адрес API и количество загружаемых пользователей заданы в `src/app/users/user.service.ts`.

## Команды

| Команда | Назначение |
| --- | --- |
| `npm start` | Запуск сервера разработки |
| `npm run build` | Production-сборка |
| `npm run watch` | Сборка в режиме разработки с отслеживанием изменений |
| `npm test` | Запуск тестов Vitest через Angular CLI |
| `npm test -- --watch=false` | Однократный запуск тестов |

Результат сборки находится в `dist/randomuserAngular/`; файлы для размещения на статическом веб-сервере — в подкаталоге `browser/`. Эта папка создаётся командой сборки.

В `app.spec.ts` пока остались стартовые тесты: один из них ожидает заголовок `Hello, randomuserAngular`, которого уже нет в текущем интерфейсе. При запуске тестов потребуется актуализировать эти проверки.

### Генерация компонентов

Например, создать компонент в группе пользователей без файла тестов:

```sh
npm run ng -- generate component users/example-card --skip-tests
```

CLI создаёт файлы компонента. Для использования в другом standalone-компоненте добавь созданный класс в его `imports` и укажи селектор в шаблоне.

## Документация

- [Angular](https://angular.dev/)
- [NgRx Store](https://ngrx.io/guide/store)
- [RxJS](https://rxjs.dev/)
- [Random User API](https://randomuser.me/documentation)
