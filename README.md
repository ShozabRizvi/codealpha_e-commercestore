# Koda Store

A full-stack e-commerce demonstration project built with React, TypeScript, Tailwind CSS, Node.js, Express, Prisma and SQLite.

## Project structure

- `frontend/` — React + Vite storefront.
- `backend/` — Express REST API and Prisma data layer.
- `frontend/public/` — static assets such as the site favicon and legacy local image files.
- `PHOTO_CREDITS.md` — source credits for the catalogue photography.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A local SQLite database (managed through Prisma)

## Run locally

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and replace `JWT_SECRET` with a long, random secret (at least 32 characters).

The Prisma client uses the local SQLite database file `backend/dev.db`. Apply the current schema and generate the client:

```bash
npx prisma db push
npx prisma generate
```

Seed the six Koda catalogue items:

```bash
npm run seed
```

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`. The default API URL is `http://localhost:5000/api`.

Start the storefront:

```bash
npm run dev
```

## Demo flow

1. Browse the home page, shop and collections.
2. Open a product and select an available size.
3. Add products to the shopping bag and adjust quantities.
4. Create an account or sign in.
5. Enter a delivery address and place a demo order.
6. The backend recalculates prices from the database, checks available stock, records the order and updates stock levels.

## Important demo limitations

- Checkout is a demonstration workflow. It does not collect card details or process real payments.
- Order payment status is not automatically marked as paid.
- The SQLite database is local to the backend. A production deployment should use a persistent database.
- Product photography is illustrative catalogue imagery sourced from Pexels; it does not depict Koda-manufactured garments.
- The six catalogue photographs are loaded from the Pexels CDN, so an internet connection is needed to display them. Photographer credits and source pages are listed in `PHOTO_CREDITS.md`.
- Do not use the sample setup as a production store without adding production-grade validation, payment integration, monitoring, database backups and deployment secrets.

## Main technologies

React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Framer Motion, Axios, Node.js, Express, Prisma, SQLite, bcryptjs and JSON Web Tokens.
