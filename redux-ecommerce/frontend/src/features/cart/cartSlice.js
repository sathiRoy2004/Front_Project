import { createSlice, createSelector } from '@reduxjs/toolkit';

export const PROMO_CODES = {
  ATELIER15: { code: 'ATELIER15', type: 'percent', value: 15, maxDiscount: 5000, minOrder: 0, label: '15% Member Archive Privilege' },
  FESTIVE15: { code: 'FESTIVE15', type: 'percent', value: 15, maxDiscount: 5000, minOrder: 0, label: '15% Seasonal Privilege' },
  WELCOME500: { code: 'WELCOME500', type: 'flat', value: 500, minOrder: 2000, label: '₹500 Welcome Credit (Orders ₹2,000+)' },
  UPI50: { code: 'UPI50', type: 'flat', value: 50, minOrder: 0, label: '₹50 Instant UPI Cashback' },
};

const initialState = {
  items: [], // Array of { id, title, price, image, category, quantity, variant }
  couponCode: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1, variant = null } = action.payload;
      const validQuantity = Math.max(1, parseInt(quantity, 10) || 1);

      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += validQuantity;
        if (variant) existingItem.variant = variant;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          image: product.image || '',
          category: product.category || 'General',
          quantity: validQuantity,
          ...(variant ? { variant } : {}),
        });
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const validQuantity = parseInt(quantity, 10);

      if (!Number.isInteger(validQuantity) || validQuantity < 1) {
        return;
      }

      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity = validQuantity;
      }
    },
    applyCoupon: (state, action) => {
      const normalized = String(action.payload || '').trim().toUpperCase();
      if (PROMO_CODES[normalized]) {
        state.couponCode = normalized;
      }
    },
    removeCoupon: (state) => {
      state.couponCode = null;
    },
    clearCart: (state) => {
      state.items = [];
      state.couponCode = null;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  removeCoupon,
  clearCart,
} = cartSlice.actions;

// Base selectors
export const selectCartItems = (state) => state.cart.items;
export const selectAppliedCoupon = (state) => state.cart.couponCode || null;

// Memoized derived selectors
export const selectCartItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2))
);

export const selectCartDiscount = createSelector(
  [selectCartSubtotal, selectAppliedCoupon],
  (subtotal, couponCode) => {
    if (!couponCode || subtotal <= 0) return 0;
    const promo = PROMO_CODES[couponCode];
    if (!promo || subtotal < promo.minOrder) return 0;

    if (promo.type === 'percent') {
      const raw = (subtotal * promo.value) / 100;
      return Number(Math.min(raw, promo.maxDiscount || raw).toFixed(2));
    }
    return Number(Math.min(promo.value, subtotal).toFixed(2));
  }
);

export const selectCartEstimatedShipping = createSelector([selectCartSubtotal], (subtotal) => {
  if (subtotal === 0) return 0;
  return subtotal >= 999 ? 0 : 99.0;
});

export const selectCartEstimatedTax = createSelector(
  [selectCartSubtotal, selectCartDiscount],
  (subtotal, discount) => {
    const taxable = Math.max(0, subtotal - discount);
    return Number((taxable * 0.05).toFixed(2));
  }
);

export const selectCartEstimatedTotal = createSelector(
  [selectCartSubtotal, selectCartDiscount, selectCartEstimatedShipping, selectCartEstimatedTax],
  (subtotal, discount, shipping, tax) =>
    Number(Math.max(0, subtotal - discount + shipping + tax).toFixed(2))
);

export default cartSlice.reducer;
