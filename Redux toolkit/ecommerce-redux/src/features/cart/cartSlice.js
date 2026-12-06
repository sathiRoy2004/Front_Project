
import { createSlice, createSelector } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    preferences: {
      search: "",
      category: "all",
      sort: "default",
    },
  },

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.items.find(
        (item) => item.id === id
      );

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },

    setSearch: (state, action) => {
      state.preferences.search = action.payload;
    },

    setCategory: (state, action) => {
      state.preferences.category = action.payload;
    },

    setSort: (state, action) => {
      state.preferences.sort = action.payload;
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  setSearch,
  setCategory,
  setSort,
} = cartSlice.actions;

// Memoized cart calculations
export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

// 5% discount for orders above ₹3,000
export const selectDiscount = createSelector(
  [selectSubtotal],
  (subtotal) => subtotal >= 3000 ? subtotal * 0.05 : 0
);

// GST calculated after discount
export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.18
);

export const selectFinalTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);

export default cartSlice.reducer;
