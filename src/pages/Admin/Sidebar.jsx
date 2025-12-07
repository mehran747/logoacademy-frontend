// src/pages/Admin/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { FiBook, FiUsers, FiShoppingCart, FiLogOut } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  return (
    <div className="w-64 bg-indigo-800 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">پنل مدیریت</h1>
      <nav className="space-y-2">
        <NavLink
          to="/admin/courses"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          <FiBook /> لیست دوره‌ها
        </NavLink>
        <NavLink
          to="/admin/users"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          <FiUsers /> لیست کاربران
        </NavLink>
        <NavLink
          to="/admin/enrollments"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          <FiShoppingCart /> درخواست‌های ثبت‌نام
        </NavLink>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-700 transition w-full mt-10"
        >
          <FiLogOut /> خروج
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;