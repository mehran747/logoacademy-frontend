// src/hooks/usePersistLogin.js
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadUserFromStorage, setUser } from '../features/auth/authSlice';
import { jwtDecode } from 'jwt-decode';

export const usePersistLogin = () => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  useEffect(() => {
  if (token && !user) {
    try {
      const decoded = jwtDecode(token);
      dispatch(setUser({
        id: decoded.id,
        name: decoded.name || 'کاربر',
        email: decoded.email || '',
        role: decoded.role || 'user'  // ← این خط اضافه شد
      }));
    } catch (error) {
      console.error('توکن نامعتبر', error);
      localStorage.removeItem('token');
      dispatch(logout());
    }
  }

  if (!token) {
    dispatch(loadUserFromStorage());
  }
}, [token, user, dispatch]);
};