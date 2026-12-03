# Лабораторна робота №3 — Angular SPA «Каталог товарів»

Angular 19 · standalone-компоненти · signals · Reactive Forms · Router (lazy) · HttpClient + interceptor · `@defer` · OnPush · json-server

## Запуск

Потрібно: Node.js LTS (20.19+ / 22.12+), npm.

```bash
npm install
npm run start:all   # json-server (http://localhost:3000) + ng serve (http://localhost:4200)
```

Або окремо у двох терміналах: `npm run api` та `npm start`.

## Тести

```bash
npm test            # Karma + Jasmine (потрібен Chrome)
npm run test:ci     # одноразовий запуск у ChromeHeadless
```

## Функціонал

| Маршрут | Компонент | Опис |
|---|---|---|
| `/` | `HomeComponent` | Головна |
| `/products` | `ProductsListComponent` | Список: фільтр за категорією, пагінація (5/стор.), видалення, `@for … track`, `@defer` зі статистикою |
| `/products/new` | `ProductFormComponent` | Створення (Reactive Forms + валідація) |
| `/products/:id` | `ProductDetailsComponent` | Деталі; signals `loading` / `error` / `product` |
| `/products/:id/edit` | `ProductFormComponent` | Редагування |

## Структура

```
src/app/
├── app.component.ts        # меню + <router-outlet>
├── app.config.ts           # provideRouter, provideHttpClient(withInterceptors), eventCoalescing
├── app.routes.ts           # lazy-маршрути (loadComponent)
├── core/logging.interceptor.ts
└── features/
    ├── home/
    └── products/           # model, service, list, details, form, stats (+ *.spec.ts)
db.json                     # фейковий REST-бекенд
```

## Примітки

- Опціональний пункт A (NgRx) не реалізовано; стан керується signals (див. розділ «NgRx vs Signals» у звіті).
- Опціональний пункт B (`@defer`) реалізовано в `ProductsListComponent`.
