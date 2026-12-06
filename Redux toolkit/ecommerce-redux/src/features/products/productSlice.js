
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
} from "@reduxjs/toolkit";

// Normalize product data
const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        return rejectWithValue("Unable to fetch products");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch one product
export const fetchProductDetails = createAsyncThunk(
  "products/fetchProductDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${id}`
      );

      if (!response.ok) {
        return rejectWithValue("Product not found");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,
  selectedProduct: null,
  detailStatus: "idle",
});

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailStatus = "idle";
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchProductDetails.pending, (state) => {
        state.detailStatus = "loading";
      })

      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.selectedProduct = action.payload;
      })

      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearSelectedProduct } = productSlice.actions;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
} = productsAdapter.getSelectors(
  (state) => state.products
);

// Memoized category selector
export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [
    "all",
    ...new Set(products.map((product) => product.category)),
  ]
);

// Memoized filtered product selector
export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.cart.preferences,
  ],
  (products, preferences) => {
    let result = [...products];

    if (preferences.category !== "all") {
      result = result.filter(
        (p) => p.category === preferences.category
      );
    }

    if (preferences.search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(
          preferences.search.toLowerCase()
        )
      );
    }

    if (preferences.sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (preferences.sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (preferences.sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);

export default productSlice.reducer;
