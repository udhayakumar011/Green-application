# Adona's Microgreens — Full-Stack E-commerce App

A full-stack e-commerce application with a React (Vite) frontend, an Express/Mongoose backend, and a MongoDB database — all containerized and wired together with Docker Compose on a shared Docker network.

## Project structure

```
.
├── docker-compose.yml        # Orchestrates client + server + mongodb on one network
├── .env.example               # Root env vars (MongoDB root credentials) — copy to .env
├── .gitignore
│
├── client/                    # React (Vite) frontend
│   ├── Dockerfile             # Multi-stage build: vite build -> served by Nginx
│   ├── nginx.conf             # SPA routing + gzip + caching
│   ├── .dockerignore
│   ├── src/
│   │   ├── components/        # Header, Footer
│   │   ├── pages/              # Home, Products, Cart, Checkout, Login, SignUp,
│   │   │                       # Dashboard, AdminDashboard, AdminLogin, OrderSuccess...
│   │   └── styles/             # CSS modules
│   └── package.json
│
└── server/                    # Express + Mongoose backend (REST API)
    ├── Dockerfile              # Node 20 alpine image
    ├── .env.example             # Backend secrets — copy to .env
    ├── .dockerignore
    ├── server.js                # App entry point, auth + cart + user routes
    ├── models/                  # User, Product, Order, Cart, Admin (Mongoose schemas)
    ├── routes/                  # productRoutes, orderRoutes, adminRoutes, payment (Razorpay)
    └── package.json
```

## Architecture / network

Docker Compose creates one bridge network, `app-network`, that all three containers join:

- **mongodb** — official `mongo:7` image, data persisted in a named volume (`mongo-data`), reachable internally as `mongodb:27017`.
- **server** — built from `./server`, connects to Mongo using the internal hostname `mongodb`, listens on port 3000, also published to the host as `localhost:3000` (the frontend code calls `http://localhost:3000` directly, so this stays published).
- **client** — built from `./client` (Vite build → static files served by Nginx), published to the host as `localhost:5173`.

Only `server` and `client` need to be reachable from your browser, so their ports are published to the host; `mongodb`'s port is published too only so you can optionally connect a GUI tool (MongoDB Compass) to it — remove that mapping if you don't need it.

## Setup

1. Copy the example env files and fill in real values:
   ```bash
   cp .env.example .env
   cp server/.env.example server/.env
   ```
   - In root `.env`: set `MONGO_ROOT_USERNAME` / `MONGO_ROOT_PASSWORD` (used to create the MongoDB root user and build the backend's connection string).
   - In `server/.env`: set a strong `JWT_SECRET`, and your real `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.

   > The original code had a live MongoDB Atlas URI (with a real username/password) and live Razorpay keys hardcoded directly in `server.js` and `routes/payment.js`. Both have been moved to environment variables here — rotate those original credentials, since they were committed to source.

2. Build and start everything:
   ```bash
   docker compose up --build
   ```

3. Open the app:
   - Frontend: http://localhost:5173
   - Backend health check: http://localhost:3000 (should show "Backend is running 🚀")

4. Stop everything:
   ```bash
   docker compose down
   ```
   Add `-v` to also delete the MongoDB data volume: `docker compose down -v`

## Notes

- The frontend currently calls the backend using hardcoded absolute URLs (`http://localhost:3000/...`) rather than an env-based API base URL. This works fine with the published port mapping above, but if you ever change the host port, update those URLs (or refactor to a single `VITE_API_URL` env var) accordingly.
- `routes/adminRoutes.js` has a `/admin/create-admin` GET endpoint that creates a hardcoded admin account — fine for local testing, but it's an unauthenticated route, so remove or protect it before deploying anywhere public.
