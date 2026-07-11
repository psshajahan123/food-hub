# 🍽️ FoodHub

A complete, production-ready food delivery web application — built with **React 19**, **Vite**, and a **JSON Server** mock backend.

FoodHub lets people browse restaurants, search and filter by cuisine, build an order like a running receipt, check out, and track delivery — plus a full **Admin Dashboard** for managing restaurants, foods, orders, and users.

> **Author:** Shajahan
> **Project:** FoodHub

---

## ✨ Design language

FoodHub intentionally avoids copying Swiggy/Zomato's visual style. Its own identity is the **kitchen order ticket**: perforated card edges, rubber-stamp rating badges, and monospaced figures for prices — like every order is a printed receipt. Colors: deep "chili teal" (`#0E6E5C`) as the primary, warm "mango" (`#FFB100`) as the accent, on a warm cream background. Typography pairs **Fraunces** (display) with **Inter** (body) and **JetBrains Mono** (prices/data).

---

## 🧱 Tech stack

| Layer             | Choice                                    |
|--------------------|--------------------------------------------|
| UI library          | React 19                                    |
| Build tool            | Vite 8                                       |
| Routing                | React Router v7                              |
| State management         | React Context API (Auth, Cart, Toast)         |
| HTTP client                | Axios                                          |
| Styling                     | Tailwind CSS v4                                 |
| SEO                            | react-helmet-async                              |
| Mock backend                     | JSON Server                                      |

---

## 📁 Folder structure

```
foodhub/
├── public/
│   └── favicon.svg
├── server/
│   └── db.json                # JSON Server mock database (seed data)
├── src/
│   ├── assets/                # Static images
│   ├── components/            # Reusable UI components (one folder per component)
│   │   ├── Navbar/  Footer/  RestaurantCard/  FoodCard/  CategoryCard/
│   │   ├── SearchBar/  Loader/  Modal/  Toast/  Pagination/  Button/
│   │   ├── StarRating/  QuantityStepper/  PromoInput/  EmptyState/
│   │   └── ErrorBoundary/  ProtectedRoute/  SEO/  AdminSidebar/
│   ├── context/                # AuthContext, CartContext, ToastContext
│   ├── hooks/                  # useAuth, useCart, useToast, useFetch,
│   │                           # useDebounce, useLocalStorage, usePagination
│   ├── layouts/                 # MainLayout, AuthLayout, AdminLayout
│   ├── pages/                    # One file per route
│   │   ├── Home.jsx  Restaurants.jsx  RestaurantDetails.jsx  FoodMenu.jsx
│   │   ├── Cart.jsx  Checkout.jsx  OrderSuccess.jsx  Orders.jsx
│   │   ├── Login.jsx  Signup.jsx  Profile.jsx  NotFound.jsx
│   │   └── admin/
│   │       ├── Dashboard.jsx  ManageRestaurants.jsx  ManageFoods.jsx
│   │       └── ManageOrders.jsx  ManageUsers.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx        # Central route table, all pages lazy-loaded
│   ├── services/                 # Axios calls, one file per resource
│   │   ├── api.js  authService.js  restaurantService.js
│   │   └── foodService.js  orderService.js  userService.js
│   ├── utils/                     # constants, formatters, validators, pricing
│   ├── App.jsx                     # Provider composition root
│   ├── main.jsx                     # Entry point
│   └── index.css                     # Design tokens + Tailwind
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Features

**Authentication** — login, register, logout, protected routes (customer + admin), session persisted in `localStorage`.

**Restaurants** — search, filter by cuisine, sort by rating/delivery time/price, restaurant details with reviews and a 5-star rating input.

**Food** — categorized menus, in-menu search, add/remove from cart, quantity stepper, veg/non-veg markers, "popular" badges.

**Cart** — dynamic subtotal, delivery fee (free above ₹500), 5% tax, promo codes (`FOODHUB10`, `WELCOME50`, `FREESHIP`), grand total, single-restaurant cart guard.

**Checkout** — saved address book, add new address, payment method selection, place order.

**Profile** — edit personal info, manage address book, see recent orders.

**Admin dashboard** — platform stats, manage restaurants/foods/orders (CRUD) and users (role management), protected by an admin-only route guard.

**Engineering** — lazy-loaded routes + `React.Suspense`, a class-based `ErrorBoundary`, custom hooks, memoized components, lazy-loaded images, per-page SEO meta tags, fully responsive/mobile-first layout, accessible focus states, `prefers-reduced-motion` support.

---

## 🛠️ Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API URL (optional)

```bash
cp .env.example .env
```

`.env` already points at `http://localhost:4000`, which is what the mock backend runs on below.

### 3. Run the mock backend (JSON Server)

```bash
npm run server
```

This serves `server/db.json` at `http://localhost:4000` with REST endpoints: `/restaurants`, `/foods`, `/orders`, `/users`.

### 4. Run the frontend

In a second terminal:

```bash
npm run dev
```

Or run **both together**:

```bash
npm run dev:all
```

Visit **http://localhost:5173**.

### Demo accounts

| Role  | Email                | Password    |
|-------|-----------------------|-------------|
| Admin | admin@foodhub.dev      | admin123    |
| User  | aisha@example.com       | password123 |

---

## 📦 Build & deploy

### Build for production

```bash
npm run build
```

Output is written to `dist/`.

### Preview the production build locally

```bash
npm run preview
```

### Deploying to Vercel

You have two options. **Option A is recommended** — it's more robust and is how a real production app would be set up. Option B is a quick single-deploy demo with an important limitation.

#### Option A (recommended): frontend on Vercel, API on Render/Railway

The mock API needs a persistent disk to actually save signups, orders, and admin edits. Vercel's serverless functions don't have one, so host the API somewhere that does:

1. **Deploy the API** to [Render](https://render.com) (or Railway/Fly.io):
   - New **Web Service** → connect this repo.
   - Build command: `npm install`
   - Start command: `npx json-server server/db.json --port $PORT --host 0.0.0.0`
   - Copy the resulting URL, e.g. `https://foodhub-api.onrender.com`.
   - *(Free tiers spin down when idle — the first request after a while will be slow to wake up.)*

2. **Deploy the frontend** to Vercel:
   ```bash
   npm install -g vercel
   vercel
   ```
   Or connect the repo at vercel.com/new. Vercel auto-detects Vite (`npm run build` → `dist`).
   - In **Project Settings → Environment Variables**, add `VITE_API_BASE_URL` = your Render URL from step 1.
   - Redeploy so the env var takes effect.

#### Option B: everything on Vercel (single deploy, demo-only)

This repo includes `api/index.js`, a Vercel Serverless Function that wraps JSON Server, so you *can* deploy both frontend and API from one Vercel project with no second service.

```bash
vercel
```
Then set `VITE_API_BASE_URL=/api` as an environment variable (a relative path works because both the frontend and API share the same Vercel domain — this also sidesteps CORS entirely) and redeploy.

**⚠️ Limitation:** Vercel's deployed bundle is read-only, so the function copies the seed data into `/tmp` on cold start. `/tmp` is wiped whenever a new instance spins up (new deploy, scale event, or after inactivity) and isn't shared across instances — so **signups, placed orders, and admin edits will randomly disappear**. Reads (browsing restaurants/menus) work fine. Use this only for a quick portfolio demo, not anything where data needs to stick around — use Option A for that.

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```
Or connect the repo at app.netlify.com — set **Build command** to `npm run build` and **Publish directory** to `dist`. A `netlify.toml` is included with a SPA redirect rule so client-side routes don't 404 on refresh. Netlify doesn't run the JSON Server API for you, so point `VITE_API_BASE_URL` at an API hosted per Option A above.

---

## 🧩 Available scripts

| Script             | What it does                                  |
|---------------------|-------------------------------------------------|
| `npm run dev`         | Start the Vite dev server                        |
| `npm run server`        | Start the JSON Server mock API on port 4000      |
| `npm run dev:all`         | Run the dev server and mock API together         |
| `npm run build`             | Build for production into `dist/`                |
| `npm run preview`             | Preview the production build locally              |
| `npm run lint`                  | Lint the codebase with oxlint                       |

---

## 📄 License

Built as a portfolio/reference project. Free to use and adapt.

---

Developed by **Shajahan**
