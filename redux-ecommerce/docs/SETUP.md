# ShopSphere Setup & Execution Guide (Windows / PowerShell)

This guide walks you through setting up and running **ShopSphere** on Windows using PowerShell.

Because the entire application runs natively in the frontend with client-side localStorage persistence, there are **no backend servers, MongoDB services, or extra background processes** to configure.

---

## 1. Prerequisites

Verify that Node.js and npm are installed:

```powershell
node -v
npm -v
```

---

## 2. Installation & Quick Start

Navigate to the `frontend/` directory and install dependencies:

```powershell
cd frontend
npm install
```

Start the Vite development server:

```powershell
npm run dev
```

Open your browser to:
👉 **`http://localhost:5173`**

---

## 3. Demo Credentials

You can test with pre-seeded accounts immediately using the **1-Click Demo Login** button on the `/login` page or by entering:

* **Email:** `anubhav@example.com`
* **Password:** `Password123!`

Alternatively, you can register any new account on `/register` — it will be saved in your browser's `localStorage` and persist across page refreshes.

---

## 4. Running Automated Tests

Run the full Vitest suite (34 tests):

```powershell
cd frontend
npx vitest run
```

---

## 5. Production Build

To build the optimized static production bundle:

```powershell
cd frontend
npm run build
```

The output will be placed in `frontend/dist/`, ready to be hosted on any static hosting platform (Vercel, Netlify, GitHub Pages, etc.).
