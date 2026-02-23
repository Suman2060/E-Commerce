

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, LoginCredentials, SignUpCredentials } from "../type/product";
import { loginUser, logoutUser, getStoredToken, signupUser } from "../services/Authservice";

// Async login thunk
export const loginThunk = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const token = await loginUser(credentials);
      return token;
    } catch {
      return rejectWithValue("Invalid username or password.");
    }
  }
);

// Async signup thunk
export const signupThunk = createAsyncThunk(
  "auth/signup",
  async (credentials: SignUpCredentials, { rejectWithValue }) => {
    try {
      await signupUser(credentials);
      return "Success";
    } catch {
      return rejectWithValue("Failed to create account. Please try again.");
    }
  }
);

// Check localStorage on startup for existing session
const storedToken = getStoredToken();

const initialState: AuthState = {
  token: storedToken,
  isAuthenticated: !!storedToken,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      logoutUser();
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.token = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      })
      .addCase(signupThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(signupThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;