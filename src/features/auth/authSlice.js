// src/features/auth/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
    },
    loadUserFromStorage: (state) => {
      const token = localStorage.getItem('token');
      if (token) {
        state.token = token;
      }
    },
    setUser: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
        role: action.payload.role || 'user'  // مهم!
      };
    },
  },
});

export const { loginSuccess, logout, loadUserFromStorage, setUser } = authSlice.actions;
export default authSlice.reducer;