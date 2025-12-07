// src/pages/Auth.jsx
import { useState, useEffect } from 'react';
import { useLoginMutation, useRegisterMutation } from '../services/authApi';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  const [login, { isLoading: loginLoading }] = useLoginMutation();
  const [register, { isLoading: registerLoading }] = useRegisterMutation();

  useRegisterMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // ریدایرکت امن بعد از لاگین (بدون warning)
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let result;

      if (isLogin) {
        result = await login({
          email: formData.email,
          password: formData.password,
        }).unwrap();
      } else {
        result = await register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone || undefined,
        }).unwrap();
      }

      dispatch(loginSuccess(result));
      toast.success(isLogin ? 'با موفقیت وارد شدید!' : 'ثبت‌نام با موفقیت انجام شد');
      // نیازی به navigate نیست → useEffect خودش انجام میده
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }

    } catch (err) {
      const message = err.data?.message || 'خطایی رخ داد، دوباره تلاش کنید';
      toast.error(message);
    }
  };

  const isLoading = loginLoading || registerLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          {isLogin ? 'ورود به حساب' : 'ساخت حساب جدید'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* فقط در حالت ثبت‌نام */}
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-indigo-500 focus:outline-none transition"
              />

              <input
                type="tel"
                placeholder="شماره موبایل (اختیاری)"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-indigo-500 focus:outline-none transition"
              />
            </>
          )}

          <input
            type="email"
            placeholder="ایمیل"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-indigo-500 focus:outline-none transition"
          />

          <input
            type="password"
            placeholder="رمز عبور"
            required
            minLength="6"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-indigo-500 focus:outline-none transition"
          />

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-lg text-white transition ${
              isLoading
                ? 'bg-indigo-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isLoading ? 'در حال پردازش...' : isLogin ? 'ورود' : 'ثبت‌نام'}
          </button>
        </form>

        <p className="text-center mt-8 text-gray-600">
          {isLogin ? 'حساب کاربری ندارید؟ ' : 'قبلاً ثبت‌نام کرده‌اید؟ '}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-indigo-600 font-bold hover:underline"
          >
            {isLogin ? 'ثبت‌نام کنید' : 'وارد شوید'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;