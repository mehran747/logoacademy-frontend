// src/components/layout/Header.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { FiUser, FiLogOut } from 'react-icons/fi';

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">          

          {/* منوی اصلی - وسط و راستچین */}
          <nav className="flex items-center space-x-reverse-8 space-x-8"> {/* space-x-reverse برای راستچین */}
            <Link to="/" className="text-xl font-bold text-indigo-600 hover:text-indigo-800 transition">
              لوگوآکادمی
            </Link>
            <Link to="/courses" className="text-gray-700 hover:text-indigo-600 font-medium transition">
              دوره‌های ما
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium transition">
              درباره ما
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium transition">
              تماس با ما
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-700">سلام، {user.name.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-red-600 hover:text-red-700">
                  <FiLogOut className="w-6 h-6" />
                </button>
                <Link 
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700">
                  {user.role === 'admin' ? 'پنل مدیریت' : 'داشبورد'}
                </Link>
              </>
            ) : (
              <Link to="/auth" className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700">
                ورود / ثبت‌نام
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;