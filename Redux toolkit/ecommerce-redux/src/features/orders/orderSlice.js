
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderDetails) => {
    // Simulate server request
    await new Promise((resolve) =>
      setTimeout(resolve, 1200)
    );

    return {
      ...orderDetails,
      orderId: "ORD-" + Date.now(),
      date: new Date().toLocaleString(),
      status: "Confirmed",
    };
  }
);

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    items: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.unshift(action.payload);
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default orderSlice.reducer;
