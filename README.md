# E-commerce Project

A React storefront where you can browse products, manage a cart, choose delivery options and place orders, backed by an Express REST API.

## Features

- Product listing with add to cart
- Cart with item removal and per-item delivery options
- Payment summary and order placement
- Order history
- Unit and integration tests with Vitest and React Testing Library

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, React Router, Axios, Day.js, Vite |
| Backend | Node.js, Express, Sequelize |
| Database | SQLite (via sql.js) locally; MySQL or PostgreSQL through `RDS_*` environment variables |
| Testing | Vitest, React Testing Library |

## Getting started

You need Node.js 22 or newer.

```bash
git clone https://github.com/dubeydevanshdev-stack/Ecommerce-project.git
cd Ecommerce-project
```

Start the backend (runs on port 3000):

```bash
cd ecommerce-backend
npm install
npm run dev
```

In a second terminal, start the frontend:

```bash
cd react-project
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). API and image requests are proxied to the backend.

## Tests

```bash
cd react-project
npx vitest run
```

## API

| Route | Purpose |
|---|---|
| `/api/products` | Product catalogue |
| `/api/cart-items` | View, add, update and remove cart items |
| `/api/delivery-options` | Delivery choices |
| `/api/payment-summary` | Cart totals |
| `/api/orders` | Place and list orders |
| `/api/reset` | Restore default data |

## Project structure

```
ecommerce-backend/   Express API, models, routes, seed data
react-project/       React app (pages, components, utils, tests)
```

## Roadmap

- [ ] Product search
- [ ] Update cart item quantity
- [ ] "Add to Cart" from the orders page
- [ ] Live order tracking (the page currently shows sample data)

## Credits

The backend comes from [SuperSimpleDev's ecommerce project](https://github.com/SuperSimpleDev/ecommerce-project). The React frontend was built on top of it.
