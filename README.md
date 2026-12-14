# Koda Store

A full-stack e-commerce demonstration project built with React, TypeScript, Tailwind CSS, Node.js, Express, Prisma and SQLite/libSQL.

## Project structure

- `frontend/` — React + Vite storefront.
- `backend/` — Express REST API and Prisma data layer.
- `frontend/public/` — static assets such as the site favicon and legacy local image files.
- `PHOTO_CREDITS.md` — source credits for the catalogue photography.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A local SQLite database for development

## Run locally

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and replace `JWT_SECRET` with a long, random secret (at least 32 characters). Leave the Turso variables empty for local SQLite development.

Apply the local schema, generate the client and seed the six catalogue products:

```bash
npx prisma db push
npx prisma generate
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

## Deploy the showcase with GitHub Pages

The repository uses GitHub Actions to build and publish a static showcase from the `fix/ecommerce-store-repair` branch.

### What works in the hosted showcase

- Browse the homepage, collections, catalogue and product detail pages.
- Add products to the bag, change quantities and remove items.
- Use the temporary **Continue as demo visitor** sign-in.
- Complete a sample checkout. It only creates a temporary on-screen reference in the browser.
- Cart/session state is stored in the visitor's browser only.

The hosted showcase does not run the Express API or connect to the local SQLite database. Account creation, real authentication, persistent orders and shared database storage remain available when running the full-stack application locally. The public demo does not request a real password or delivery address.

### Enable GitHub Pages once

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Save the setting.

### Publish

Push the `fix/ecommerce-store-repair` branch. The workflow at `.github/workflows/deploy.yml` builds the Vite frontend with the GitHub Pages repository path and showcase mode, then publishes `frontend/dist`.

The expected project-site address is:

`https://shozabrizvi.github.io/codealpha_e-commercestore/`

The workflow runs automatically for new commits on the repair branch. You can also start it manually from the repository's **Actions** tab using **Deploy Koda showcase to GitHub Pages → Run workflow**.

### Test a local showcase build (optional)

From Windows CMD:

```cmd
cd frontend
set VITE_BASE_PATH=/codealpha_e-commercestore/
set VITE_SHOWCASE_MODE=true
npm run build
```

To return to the normal local full-stack setup, close that CMD window or clear those variables:

```cmd
set VITE_BASE_PATH=
set VITE_SHOWCASE_MODE=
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
- Local development uses a SQLite file; the hosted deployment uses a persistent Turso/libSQL database.
- Product photography is illustrative catalogue imagery sourced from Pexels; it does not depict Koda-manufactured garments.
- The six catalogue photographs are loaded from the Pexels CDN, so an internet connection is needed to display them. Photographer credits and source pages are listed in `PHOTO_CREDITS.md`.
- This is an internship learning/showcase project, not a production-ready commercial store. Do not use it for real customer data or payments without further security, privacy, monitoring, backup and payment work.

## Main technologies

React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Framer Motion, Axios, Node.js, Express, Prisma, SQLite/libSQL, bcryptjs and JSON Web Tokens.
