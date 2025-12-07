// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { courseApi } from '../services/courseApi';
import { authApi } from '../services/authApi';   
import { adminApi } from '../services/adminApi';  
import authReducer from '../features/auth/authSlice';

export const store = configureStore({
  reducer: {
    // RTK Query APIs
    [courseApi.reducerPath]: courseApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    // Slice معمولی
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(courseApi.middleware)
      .concat(authApi.middleware)
      .concat(adminApi.middleware),
});

setupListeners(store.dispatch);

export default store;