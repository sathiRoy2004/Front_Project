# ShopSphere — Premium Frontend E-Commerce Application

ShopSphere is a full-featured, modern e-commerce web platform engineered with **React 19, Vite 6, and Redux Toolkit**, running 100% on the frontend with **client-side LocalStorage persistence**.

It delivers a complete production-grade online shopping experience — product discovery, instant search, responsive category filtering, cart management, user authentication, interactive payment gateway, and order tracking — with **zero backend servers or database installation required**.

---

## Key Highlights & Core Features

* **100% Standalone Frontend Architecture**: All state management, user accounts, sessions, and orders run natively in the browser with persistent `localStorage` synchronization.
* **Visual Design & Theming**:
  * Clean typography, warm off-white tones with indigo accents in Light Mode.
  * Deep midnight slate in Dark Mode (interactive toggle in header with Redux Persist).
  * Smooth micro-interactions, responsive grids, accessible keyboard navigation, and loading skeleton states.
* **Indian Currency (INR / ₹)**:
  * All catalogue pricing, line items, and totals are formatted in Indian Rupees (₹) using `Intl.NumberFormat('en-IN')` (e.g., `₹9,345.75`).
  * Free express delivery for orders $\ge ₹999$ (flat ₹99 delivery below ₹999).
  * Standard 5% GST tax calculation.
* **Real Payment UI with Audio Animation**:
  * **UPI Apps**: Google Pay, PhonePe, Paytm, BHIM, CRED Pay, and Amazon Pay with branded SVG badges, quick VPA suffix chips, and an interactive scanning QR code with laser beam animation.
  * **Debit / Credit Cards**: Visual 3D ATM/Credit card preview updating live with card number, cardholder name, expiry, and CVV, supporting Visa, Mastercard, and RuPay.
  * **Net Banking**: HDFC Bank, State Bank of India (SBI), ICICI Bank, Axis Bank, and Kotak Bank logos.
  * **Audio Chime & Processing Animation**: Built-in Web Audio API synthesizer that plays the authentic multi-note UPI payment success chime with a 3-step security verification overlay.
* **User Authentication & Session Management**:
  * Pre-seeded with instant 1-Click Demo Login (`anubhav@example.com` / `Password123!`).
  * New user registration with email uniqueness validation.
  * Active session persistence via `localStorage` and `authSlice`.
* **Order History & Tracking**:
  * Generates unique order IDs (`ORD-XXXXX-XXXX`).
  * Saves item snapshots, shipping addresses, payment method, and timestamps.
  * Complete order confirmation and persistent order history pages.
* **Automated Test Coverage**: 34 automated unit and component test cases (Vitest + React Testing Library) passing with 100% success rate.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Tooling** | React 19, Vite 6, JavaScript (ES modules) |
| **State Management** | Redux Toolkit (`createSlice`, `createAsyncThunk`, `createEntityAdapter`, `createSelector`), React Redux |
| **Persistence** | Redux Persist (Cart & UI Preferences) + `storageService` (LocalStorage Auth & Orders) |
| **Routing** | React Router DOM v7 (with `ProtectedRoute`) |
| **Icons & Notifications** | Lucide React, React Hot Toast |
| **Audio Engine** | Web Audio API (Native synthesized UPI chime & UI clicks) |
| **Product Catalogue** | Direct Fake Store API with automatic fallback to embedded Indian Rupees seed catalog |
| **Testing** | Vitest, React Testing Library, JSDOM |

---

## Project Structure

```
ShopSphere/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/                   # Normalized product, auth, and order API interfaces
│   │   │   ├── authApi.js
│   │   │   ├── orderApi.js
│   │   │   └── productApi.js
│   │   ├── app/                   # Redux store configuration, custom hooks & logger
│   │   │   ├── hooks.js
│   │   │   ├── loggerMiddleware.js
│   │   │   └── store.js
│   │   ├── components/            # Reusable UI components
│   │   │   ├── checkout/          # RealPaymentUI (UPI, Cards, Net Banking, Audio Chime)
│   │   │   ├── common/            # PriceDisplay, SafeImage, RatingStars, Modals, Breadcrumbs
│   │   │   ├── layout/            # Header (Dark/Light toggle), Footer, MainLayout
│   │   │   └── products/          # ProductCard, ProductGrid
│   │   ├── data/                  # Embedded INR Fallback Catalog (20 normalized products)
│   │   │   └── fallbackCatalog.js
│   │   ├── features/              # Redux slices
│   │   │   ├── auth/              # authSlice (login, register, session)
│   │   │   ├── cart/              # cartSlice (items, subtotal, shipping, tax)
│   │   │   ├── orders/            # ordersSlice (order creation, history)
│   │   │   ├── preferences/       # preferencesSlice (theme light/dark)
│   │   │   └── products/          # productsSlice (entity adapter, filters, search, sort)
│   │   ├── pages/                 # Full pages (Home, Products, Detail, Cart, Checkout, etc.)
│   │   ├── routes/                # Route definitions & ProtectedRoute wrapper
│   │   ├── services/              # Storage engine (LocalStorage Users & Orders)
│   │   │   └── storageService.js
│   │   ├── styles/                # CSS custom properties, design tokens & reset
│   │   │   ├── global.css
│   │   │   └── variables.css
│   │   ├── tests/                 # Vitest & RTL test suites (34 tests)
│   │   │   ├── cartSlice.test.js
│   │   │   ├── components.test.jsx
│   │   │   ├── productsSlice.test.js
│   │   │   └── storageService.test.js
│   │   ├── utils/                 # Audio synthesizer (Web Audio API)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── docs/                          # Architecture & setup guides
├── .gitignore
└── README.md
```

---

## Quick Start (Run in Seconds)

Because all logic runs directly in the frontend, there are **no backend databases, Node server processes, or extra ports** required.

### 1. Install Dependencies
```powershell
cd frontend
npm install
```

### 2. Run the Development Server
```powershell
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## Demo Accounts (Instant Testing)

You can click **"Instant Demo Sign-In (1-Click)"** on the `/login` page or use these credentials:

| Email | Password | Role |
| :--- | :--- | :--- |
| `anubhav@example.com` | `Password123!` | Customer (Pre-loaded with order history) |
| `priya@example.com` | `Password123!` | Customer |

You can also click **"Create account"** to register any new account; it will persist in your browser's `localStorage`.

---

## Running Automated Tests

Run the full Vitest suite:
```powershell
cd frontend
npx vitest run
```
**Result**: 34 passed (34 total) across 4 test files.

## Building for Production

Compile minified production assets:
```powershell
cd frontend
npm run build
```
Outputs optimized bundles into `frontend/dist/`.
