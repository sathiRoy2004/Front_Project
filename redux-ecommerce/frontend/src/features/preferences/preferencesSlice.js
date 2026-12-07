import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  viewMode: 'grid', // 'grid' | 'list'
  itemsPerPage: 8,
  wishlist: [], // Array of saved product summaries
  recentlyViewed: [], // Array of up to 8 recently inspected products
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    setItemsPerPage: (state, action) => {
      state.itemsPerPage = Number(action.payload) || 8;
    },
    toggleWishlist: (state, action) => {
      const product = action.payload;
      if (!product || !product.id) return;
      if (!Array.isArray(state.wishlist)) state.wishlist = [];
      const exists = state.wishlist.some((item) => item.id === product.id);
      if (exists) {
        state.wishlist = state.wishlist.filter((item) => item.id !== product.id);
      } else {
        state.wishlist.unshift({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
        });
      }
    },
    addRecentlyViewed: (state, action) => {
      const product = action.payload;
      if (!product || !product.id) return;
      if (!Array.isArray(state.recentlyViewed)) state.recentlyViewed = [];
      state.recentlyViewed = state.recentlyViewed.filter((item) => item.id !== product.id);
      state.recentlyViewed.unshift({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        rating: product.rating,
      });
      if (state.recentlyViewed.length > 6) {
        state.recentlyViewed = state.recentlyViewed.slice(0, 6);
      }
    },
  },
});

export const {
  toggleTheme,
  setViewMode,
  setItemsPerPage,
  toggleWishlist,
  addRecentlyViewed,
} = preferencesSlice.actions;

const EMPTY_ARRAY = [];

export const selectTheme = (state) => state.preferences.theme;
export const selectViewMode = (state) => state.preferences.viewMode;
export const selectItemsPerPage = (state) => state.preferences.itemsPerPage;
export const selectWishlist = (state) => state.preferences?.wishlist ?? EMPTY_ARRAY;
export const selectRecentlyViewed = (state) => state.preferences?.recentlyViewed ?? EMPTY_ARRAY;

export default preferencesSlice.reducer;
