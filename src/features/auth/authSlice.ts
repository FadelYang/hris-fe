import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  error: string | null;
}

const tokenExists = localStorage.getItem('lockin_auth_token') === 'true';

const initialState: AuthState = {
  isAuthenticated: tokenExists,
  user: tokenExists 
    ? { name: 'Admin Demo', email: 'admin.demo@lockin-hris.com', role: 'Super HR Administrator' }
    : null,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<UserProfile>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
      localStorage.setItem('lockin_auth_token', 'true');
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload;
      localStorage.removeItem('lockin_auth_token');
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      localStorage.removeItem('lockin_auth_token');
    },
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const { loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
