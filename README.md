# PC Store API

REST API интернет-магазина компьютерных комплектующих.

## 1. О проекте

Проект представляет собой серверную часть интернет-магазина ПК-комплектующих. API предоставляет возможности для регистрации и авторизации пользователей, управления товарами и категориями, оформления заказов и управления ими.

**Технологии:**
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT (JSON Web Token)
- Argon2

## 2. Адрес API

API развернуто на платформе Render.

**Базовый URL:**

`https://pc-store-api-g77p.onrender.com`

Все запросы к API необходимо отправлять относительно этого адреса.

Например:

`GET https://pc-store-api-g77p.onrender.com/api/products`

## 3. Endpoints

### 3.1. Авторизация (`/api/auth`)

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| POST | `/api/auth/register` | Регистрация пользователя | Не требуется |
| POST | `/api/auth/login` | Авторизация пользователя | Не требуется |

**Регистрация**

`POST /api/auth/register`

Пример тела запроса:

```json
{
  "name": "Иван",
  "email": "ivan@example.com",
  "password": "password123"
}
```

**Авторизация**

`POST /api/auth/login`

Пример тела запроса:

```json
{
  "email": "ivan@example.com",
  "password": "password123"
}
```

При успешной авторизации сервер возвращает JWT-токен. Его необходимо использовать при обращении к защищённым endpoints.

### 3.2. Товары (`/api/products`)

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| GET | `/api/products` | Получение списка товаров | Не требуется |
| GET | `/api/products/:id` | Получение товара по ID | Не требуется |
| POST | `/api/products` | Создание товара | Не требуется |
| PUT | `/api/products/:id` | Обновление товара | Не требуется |
| DELETE | `/api/products/:id` | Удаление товара | Не требуется |

**Создание товара**

`POST /api/products`

Пример тела запроса:

```json
{
  "name": "AMD Ryzen 5 7600",
  "description": "6-ядерный процессор с 12 потоками.",
  "price": 85000,
  "stock": 12,
  "categoryId": 1
}
```

**Обновление товара**

`PUT /api/products/:id`

Используется для изменения данных существующего товара. Формат тела запроса соответствует формату создания товара.

### 3.3. Категории (`/api/categories`)

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| GET | `/api/categories` | Получение списка категорий | Не требуется |
| GET | `/api/categories/:id` | Получение категории по ID | Не требуется |
| POST | `/api/categories` | Создание категории | Не требуется |
| PUT | `/api/categories/:id` | Обновление категории | Не требуется |
| DELETE | `/api/categories/:id` | Удаление категории | Не требуется |

**Создание категории**

`POST /api/categories`

Пример тела запроса:

```json
{
  "name": "Процессоры",
  "description": "Центральные процессоры для компьютеров."
}
```

### 3.4. Заказы (`/api/orders`)

Все маршруты заказов требуют авторизации через JWT.

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| POST | `/api/orders` | Создание заказа | Требуется |
| GET | `/api/orders` | Получение списка заказов | Требуется |
| GET | `/api/orders/:id` | Получение заказа по ID | Требуется |
| PATCH | `/api/orders/:id/status` | Изменение статуса заказа | Только admin |
| PATCH | `/api/orders/:id/cancel` | Отмена заказа | Требуется |

**Создание заказа**

`POST /api/orders`

Пример тела запроса:

```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 3,
      "quantity": 1
    }
  ]
}
```

**Изменение статуса заказа**

`PATCH /api/orders/:id/status`

Доступно только администраторам.

**Отмена заказа**

`PATCH /api/orders/:id/cancel`

### 3.5. Профиль пользователя (`/api/profile`)

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| GET | `/api/profile` | Проверка авторизации и получение данных пользователя | Требуется |

Пример ответа:

```json
{
  "message": "Authorized successfully",
  "user": {
    "...": "Данные авторизованного пользователя"
  }
}
```

Фактическая структура объекта `user` зависит от данных, которые помещаются в `req.user` при проверке JWT.

### 3.6. Административный доступ (`/api/admin`)

| Метод | Endpoint | Описание | Авторизация |
|---|---|---|---|
| GET | `/api/admin` | Проверка доступа администратора | Только admin |

Пример успешного ответа:

```json
{
  "message": "Welcome, administrator!"
}
```

## 4. Авторизация и роли пользователей

Для работы с защищёнными маршрутами необходимо передавать JWT-токен в HTTP-заголовке `Authorization`.

Формат заголовка:

```http
Authorization: Bearer YOUR_TOKEN
```

Токен получается после успешного выполнения запроса:

`POST /api/auth/login`

**Роли пользователей:**

- `user` — обычный пользователь.
- `admin` — администратор.

Администратор имеет доступ к маршрутам, защищённым проверкой роли `admin`.

## 5. Подключение API на frontend

Для взаимодействия с API можно использовать стандартный JavaScript `fetch`.

### Пример базовой настройки

```javascript
const API_URL = "https://pc-store-api-g77p.onrender.com";
```

### Получение списка товаров

```javascript
async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/api/products`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Ошибка получения товаров");
    }

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

### Регистрация пользователя

```javascript
async function registerUser(userData) {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Ошибка регистрации");
  }

  return data;
}
```

### Авторизация пользователя

```javascript
async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Ошибка авторизации");
  }

  localStorage.setItem("token", data.token);

  return data;
}
```

### Запрос с авторизацией

Для защищённых маршрутов необходимо передавать токен:

```javascript
async function getProfile() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/profile`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Ошибка получения профиля");
  }

  return data;
}
```

При выходе пользователя из аккаунта необходимо удалить сохранённый токен:

```javascript
localStorage.removeItem("token");
```

## 6. Обработка ошибок

API использует стандартные HTTP-статусы для обозначения результата выполнения запросов.

| Код | Значение | Описание |
|---|---|---|
| 200 | OK | Запрос выполнен успешно |
| 201 | Created | Ресурс успешно создан |
| 400 | Bad Request | Некорректные данные запроса |
| 401 | Unauthorized | Отсутствует или недействителен токен |
| 403 | Forbidden | Недостаточно прав доступа |
| 404 | Not Found | Запрашиваемый ресурс не найден |
| 409 | Conflict | Конфликт данных, например пользователь с таким email уже существует |
| 500 | Internal Server Error | Внутренняя ошибка сервера |

При обработке ответа frontend-разработчику рекомендуется проверять свойство `response.ok` и обрабатывать ошибки.

## 7. Локальный запуск проекта

Если frontend-разработчику необходимо запустить API локально, можно выполнить следующие действия.

### 1. Клонирование репозитория

```bash
git clone https://github.com/RomanPolezhaev/PC-store-API
```

### 2. Переход в папку проекта

```bash
cd PC-store-API
```

### 3. Установка зависимостей

```bash
npm install
```

### 4. Настройка переменных окружения

В корне проекта необходимо создать файл `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/pc_store_db?schema=public"
JWT_SECRET="your_secret_key"
JWT_EXPIRES_IN="1h"
```

Вместо `USER` и `PASSWORD` необходимо указать данные локальной базы PostgreSQL.

`JWT_SECRET` должен содержать собственный секретный ключ. Не следует использовать примерный ключ в реальном проекте.

### 5. Подготовка базы данных

Необходимо убедиться, что PostgreSQL запущен и база данных `pc_store_db` создана.

Затем выполнить миграции:

```bash
npx prisma migrate deploy
```

Генерация Prisma Client:

```bash
npx prisma generate
```

### 6. Запуск сервера

Для запуска в режиме разработки:

```bash
npm run dev
```

Для обычного запуска:

```bash
npm start
```

После запуска API будет доступно по адресу:

`http://localhost:3000`

## 8. Развёртывание

Проект размещён на платформе Render.

При создании собственного сервиса необходимо указать:

- **Runtime:** Node.js
- **Build Command:** `npm ci && npx prisma generate`
- **Start Command:** `npm start`

Также необходимо добавить переменные окружения:

- `DATABASE_URL` — строка подключения к PostgreSQL.
- `JWT_SECRET` — секретный ключ для JWT.
- `JWT_EXPIRES_IN` — срок действия токена.

После настройки окружения необходимо применить миграции к базе данных:

```bash
npx prisma migrate deploy
```

---

**Важно:** frontend-разработчику не требуется самостоятельно создавать таблицы базы данных или подключаться к PostgreSQL. Все операции с данными выполняются через HTTP-запросы к REST API.
