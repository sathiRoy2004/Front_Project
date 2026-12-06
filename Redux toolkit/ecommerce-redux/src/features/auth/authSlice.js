
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

// Simulated login request
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    if (
      !credentials.username.trim() ||
      !credentials.password.trim()
    ) {
      return rejectWithValue(
        "Please enter username and password"
      );
    }

    return {
      username: credentials.username,
      token: "demo-session-token",
    };
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    token: null,
    status: "idle",
    error: null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.username;
        state.token = action.payload.token;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
