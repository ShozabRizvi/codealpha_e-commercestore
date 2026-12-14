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

## Deploy with Vercel

The repository is configured as two separate Vercel projects:

- Frontend project root: `frontend/` (Vite static site with React Router fallback).
- Backend project root: `backend/` (Express app exported for Vercel Functions).

A persistent Turso/libSQL database is used by the hosted API. A local SQLite file is not suitable for a serverless deployment because the function filesystem is not a durable database store.

### 1. Create and deploy the backend project

Install and sign in to the Vercel CLI:

```cmd
npm install -g vercel
vercel login
```

In CMD, from the repository root:

```cmd
cd backend
vercel link
```

Create a Vercel project named `koda-store-api` when prompted, using the current `backend` folder as its project root. Do not deploy yet.

In the Vercel dashboard, open the `koda-store-api` project and add a Turso database from the Storage/Marketplace section. The integration supplies `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to the project. Back in the linked backend CMD window, add a production `JWT_SECRET` with at least 32 random characters:

```cmd
vercel env add JWT_SECRET production
```

When prompted, paste a newly generated secret. Do not commit or share it. Check the variable names (not their values) and initialize the remote schema and catalogue from the backend folder:

```cmd
vercel env ls
vercel env run -e production -- npm run seed:remote
```

The remote seed creates the required tables if they do not exist and inserts/updates the six Koda catalogue products. It does not create user accounts or orders.

Now deploy the backend with the production variables:

```cmd
vercel --prod
```

Copy the backend production URL shown by Vercel. Its API base URL is that URL followed by `/api`.

### 2. Create and deploy the frontend project

Open another CMD window. From the repository root:

```cmd
cd frontend
vercel link
```

Create a separate Vercel project named `koda-store-web`, using the current `frontend` folder as its project root.

Add the API URL as a production environment variable. Replace the example with your actual backend project URL:

```cmd
vercel env add VITE_API_URL production
```

When prompted, enter:

```text
https://your-koda-store-api.vercel.app/api
```

Deploy the frontend:

```cmd
vercel --prod
```

Copy the frontend production URL.

### 3. Restrict backend CORS to the deployed frontend

Open a CMD window linked to the backend project again:

```cmd
cd backend
vercel env add CLIENT_URL production
```

When prompted, enter the frontend production origin only (no trailing slash), for example:

```text
https://your-koda-store-web.vercel.app
```

Redeploy the backend so the CORS setting takes effect:

```cmd
vercel --prod
```

### 4. Verify the live application

Open these URLs in a browser, replacing the backend domain:

- Frontend: `https://your-koda-store-web.vercel.app`
- Backend health: `https://your-koda-store-api.vercel.app/api/health`

Then test catalogue loading, registration, login, account-specific carts and one demonstration order. If the frontend cannot reach the API, check that `VITE_API_URL` contains the backend URL ending in `/api`, and that backend `CLIENT_URL` exactly matches the frontend origin.

For future changes, pull the repair branch, make and test your edits locally, then run `vercel --prod` from the relevant linked project folder.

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
