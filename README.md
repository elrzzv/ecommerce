# Ecommerce. SuperSimpleDev React Course

Реализация интернет-магазина с полной функциональностью.
Учебные проекты, созданные в рамках курса SuperSimpleDev (YouTube). 

---

## Структура проектa

### 1. `ecommerce-project/` — React (TypeScript)
Основной проект курса. Интернет-магазин с полной функциональностью. Запросы на бэкенд, маршрутизация.

**Стек:** React 19, Vite, React Router 7, Vitest, Axios, dayjs

**Функциональность:**
- Каталог товаров с фильтрацией
- Корзина покупок
- Оформление заказа с выбором доставки
- Страница заказов
- Отслеживание заказов
- Маршрутизация (react-router)

**Тесты:** Vitest + Testing Library
```
src/utils/money.test.js
src/pages/home/Product.test.jsx
src/pages/home/HomePage.test.jsx
src/pages/checkout/PaymentSummary.test.jsx
```

### 2. `ecommerce_backend/` — Node.js бэкенд
Express сервер для API интернет-магазина.

**Стек:** Express, Sequelize, MySQL/PostgreSQL/SQLite

**API эндпоинты:**
- `GET /api/products` — список товаров
- `GET/POST/DELETE /api/cart-items` — корзина
- `GET/POST /api/orders` — заказы
- `GET /api/delivery-options` — варианты доставки
- `GET /api/payment-summary` — итоговая сумма
- `POST /api/reset` — сброс данных

**Запуск:**
```bash
cd ecommerce_backend
npm install
npm run dev
```

## Запуск проектf

### Frontend (ecommerce-project)

```bash
cd ecommerce-project
npm install
npm run dev
```

### Backend
```bash
cd ecommerce_backend
npm install
npm run dev
```

---

## Технологии курса

| Категория | Технологии |
|-----------|------------|
| Сборка | Vite |
| Фронтенд | React, React Router |
| Типизация | TypeScript |
| Тестирование | Vitest, Testing Library, Jest DOM |
| HTTP | Axios, fetch |
| Бэкенд | Express, Sequelize |
| Базы данных | MySQL, PostgreSQL, SQLite |
| Утилиты | dayjs |
| Code style | ESLint |
