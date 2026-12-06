
import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import orderReducer from "../features/orders/orderSlice";

// Restore saved data
const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// Initial persisted state
const savedCart = loadState("shop-cart", []);

const savedPreferences = loadState("shop-preferences", {
  sort: "default",
  category: "all",
});

// ADD THESE TWO PARTS HERE
const savedAuth = loadState("shop-session", {
  user: null,
  token: null,
  status: "idle",
  error: null,
});

const savedOrders = loadState("shop-orders", {
  items: [],
  status: "idle",
  error: null,
});

// Logger middleware
const loggerMiddleware = (storeAPI) => (next) => (action) => {
  console.log("Redux Action:", action.type);

  const result = next(action);

  console.log("Updated State:", storeAPI.getState());

  return result;
};

// Save cart, preferences, auth and orders
const persistenceMiddleware = (storeAPI) => (next) => (action) => {
  const result = next(action);

  const state = storeAPI.getState();

  localStorage.setItem(
    "shop-cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "shop-preferences",
    JSON.stringify(state.cart.preferences)
  );

 localStorage.setItem(
  "shop-session",
  JSON.stringify({
    user: state.auth.user,
    token: state.auth.token,
    status: state.auth.status,
    error: null,
  })
  );

  localStorage.setItem(
    "shop-orders",
    JSON.stringify(state.orders)
  );

  return result;
};

// Configure Redux store
const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: orderReducer,
  },

  // Restore saved data
  preloadedState: {
    cart: {
      items: savedCart,
      preferences: savedPreferences,
    },

    auth: savedAuth,

    orders: savedOrders,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggerMiddleware,
      persistenceMiddleware
    ),
});

export default store;
