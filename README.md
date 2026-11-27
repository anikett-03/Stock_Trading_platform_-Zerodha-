# Zerodha Clone - Full Stack Project

A full-stack Zerodha (Kite) trading clone consisting of three main packages:
- **Frontend** (`/frontend`): Zerodha landing, marketing, about, products, pricing, support, and authentication (Signup / Login) built with React and Bootstrap. (Runs on port `3000`)
- **Dashboard** (`/dashboard`): Kite trading terminal with live watchlist, buy action modal, holdings portfolio, positions table, order history, funds, and user profile built with React and Material UI. (Runs on port `3001`)
- **Backend** (`/backend`): Node.js + Express + MongoDB backend providing APIs for authentication, holdings, positions, and order execution. (Runs on port `3002`)

---

## Architecture & Services

| Service | Directory | Port | Description |
|---|---|---|---|
| **Backend** | `./backend` | `3002` | Express REST API connected to MongoDB Atlas |
| **Dashboard** | `./dashboard` | `3001` | React Kite trading dashboard |
| **Frontend** | `./frontend` | `3000` | React landing and authentication pages |

---

## How to Run

### 1. Start Backend API
```bash
cd backend
npm install
npm start
```
*Backend runs on `http://localhost:3002`*

### 2. Start Kite Trading Dashboard
```bash
cd dashboard
npm install
npm start
```
*Dashboard runs on `http://localhost:3001`*

### 3. Start Frontend Landing Page & Auth
```bash
cd frontend
npm install
npm start
```
*Frontend runs on `http://localhost:3000`*

---

## API Endpoints

- `POST /signup` - Register a new trading account (fullname, email, password)
- `POST /login` - Log in with existing credentials
- `GET /user/:id` - Fetch user profile details
- `GET /allHoldings` - Get user stock holdings
- `GET /allPositions` - Get intraday and open positions
- `POST /newOrder` - Place a new buy/sell order
- `GET /allOrders` - Retrieve order history

---

## Key Fixes & Enhancements Applied

1. **Backend Improvements**:
   - **CORS Middleware Ordering**: Fixed middleware order so CORS headers are applied before user routes, allowing cross-origin requests from both ports 3000 and 3001.
   - **Login Authentication**: Added `POST /login` endpoint in `userRoutes.js` to allow existing users to authenticate.
   - **Orders API**: Added `GET /allOrders` route and made order creation properly async/await.
   - **Data Schema Fix**: Fixed `/addHoldings` mapping where `item.day` was incorrectly assigned to `net` instead of `item.net`.
   - **Environment Configuration**: Fixed `dotenv` path resolution so `.env` is loaded reliably.

2. **Dashboard Improvements**:
   - **Runtime Crash in Buy Modal**: Fixed `BuyActionWindow.js` which previously called `GeneralContext.closeBuyWindow()` directly on the Context object rather than consuming it via `useContext(GeneralContext)`.
   - **Live Orders Table**: Updated `Orders.js` to dynamically fetch and display placed orders from the backend with instrument, quantity, price, mode, and execution status.
   - **Live Positions**: Updated `Positions.js` to fetch positions from the backend with reliable fallback data.
   - **Dynamic Portfolio Totals**: Updated `Holdings.js` to calculate total investment, current value, total P&L, and percentage dynamically based on active holdings rather than static numbers.
   - **User Profile & Navigation**: Implemented profile dropdown in `Menu.js`, added `/profile` route with user details, and connected greetings in `Summary.js` to the logged-in user.
   - **Zero Build Warnings**: Eliminated unused imports and fixed JSX accessibility warnings across the dashboard.

3. **Frontend Improvements**:
   - **Interactive Signup / Login**: Completely redesigned `Signup.js` with responsive Bootstrap styling, a toggle between Sign Up and Log In, error alerts, and automatic redirection to the Kite Dashboard.
   - **Routing & Navbar**: Fixed case inconsistencies in Navbar paths (`/signup`, `/about`, `/product`, `/pricing`, `/support`), added a direct link to Kite Dashboard, and converted attributes to standard `className`.
   - **Call-to-Action Buttons**: Connected "Sign up Now" buttons in `OpenAccount.js`, `Hero.js`, and `Universe.js` to the actual `/signup` page.
   - **Missing Assets**: Generated and added clean image assets for all referenced products, badges, and founder profile to eliminate broken image icons.
