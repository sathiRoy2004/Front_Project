# ShopSphere Architecture & Design Document

An in-depth guide to the technical design, architectural patterns, state management, and client-side data persistence of **ShopSphere**.

---

## 1. High-Level Architecture Overview

ShopSphere uses a modular, 100% frontend-driven client architecture powered by **React 19, Redux Toolkit, and LocalStorage**:

```mermaid
flowchart TD
    subgraph UI_Layer["Presentation Layer (React 19)"]
        PAGES["Pages (Home, Catalog, Detail, Cart, Checkout, Account, Orders)"]
        COMPONENTS["Reusable Components (Header, SafeImage, PriceDisplay, RealPaymentUI)"]
        ROUTING["React Router DOM v7 (ProtectedRoute)"]
    end

    subgraph State_Layer["Centralized State Layer (Redux Toolkit)"]
        STORE["Redux Store (store.js)"]
        PRODUCTS_SLICE["productsSlice (Entity Adapter & Memoized Selectors)"]
        CART_SLICE["cartSlice (Items, Quantities & Local Estimates)"]
        AUTH_SLICE["authSlice (User Session & Auth State)"]
        ORDERS_SLICE["ordersSlice (User Orders & Confirmation)"]
        PREFS_SLICE["preferencesSlice (Dark / Light Theme)"]
    end

    subgraph Persistence_Layer["Storage & Data Engine"]
        RP["Redux Persist (shopsphere_cart, shopsphere_prefs)"]
        STORAGE_SVC["storageService (shopsphere_users, shopsphere_current_user, shopsphere_orders)"]
        FALLBACK_CATALOG["Embedded Indian Rupees Seed Catalog (20 Verified Products)"]
        FAKESTORE["Fake Store API (Live External Catalog)"]
    end

    PAGES -->|Dispatch Actions| STORE
    STORE -->|Select Data| PAGES
    STORE <-->|Sync| RP
    STORE -->|Async Thunks| STORAGE_SVC
    STORE -->|Async Thunks| FAKESTORE
    FAKESTORE -.->|Fallback on timeout| FALLBACK_CATALOG
```

---

## 2. Redux Toolkit Architecture

State management is centralized with **Redux Toolkit (RTK)** to avoid prop drilling and guarantee consistent reactive state:

### Slice Breakdown
1. **`productsSlice`**:
   * Uses `@reduxjs/toolkit`'s `createEntityAdapter()` for normalized product indexing (`ids`, `entities`).
   * Manages filtering state (`searchTerm`, `selectedCategory`, `minPrice`, `maxPrice`) and sorting options.
   * Exports memoized derived selector `selectFilteredAndSortedProducts` built via `createSelector()`.
2. **`cartSlice`**:
   * Manages cart items array `[{ id, title, price, image, category, quantity }]`.
   * Calculates subtotal, shipping (`₹0` over ₹999; `₹99` under ₹999), and 5% GST tax.
   * Persisted automatically via Redux Persist under key `shopsphere_cart`.
3. **`authSlice`**:
   * Communicates with `storageService.auth` to register, log in, retrieve sessions, and log out.
   * Never leaks passwords in state.
   * Rehydrates user session seamlessly on app load.
4. **`ordersSlice`**:
   * Dispatches order creation with item snapshots, shipping details, and payment method.
   * Loads customer order history from `storageService.orders`.
5. **`preferencesSlice`**:
   * Manages light/dark mode preference (`data-theme` attribute).
   * Persisted automatically under key `shopsphere_prefs`.

---

## 3. Storage Service Engine (`storageService.js`)

The `storageService` module serves as a client-side database:

1. **User Accounts (`shopsphere_users`)**:
   * Stores registered user accounts.
   * Enforces email uniqueness and password checks.
   * Pre-seeded with demo accounts (`anubhav@example.com`).
2. **Active Session (`shopsphere_current_user`)**:
   * Stores the currently logged-in user profile without sensitive fields.
3. **Orders Database (`shopsphere_orders`)**:
   * Authoritatively computes INR subtotal, 5% GST, and delivery costs.
   * Generates unique order identifiers (`ORD-XXXXX-XXXX`).
   * Saves complete order snapshots with items, delivery addresses, and payment timestamps.

---

## 4. Payment Gateway UI & Web Audio Engine

The Indian checkout gateway in `RealPaymentUI.jsx` is fully interactive:
* **UPI**: Interactive QR code with live animated laser scanning beam, app badges (GPay, PhonePe, Paytm, BHIM, CRED, Amazon Pay), and quick handle chips.
* **ATM / Credit Card**: Real-time 3D card preview updating as the user types card number, name, expiry, and CVV.
* **Audio Synthesis**: Native `AudioContext` synthesizer generates an authentic multi-tone UPI payment success chime with zero external audio file dependencies.
* **Verification Pipeline**: Simulates a 3-step security check before triggering order placement.
