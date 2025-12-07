// src/pages/Admin/UserForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetUsersQuery, useUpdateUserMutation } from '../../services/adminApi';
import toast from 'react-hot-toast';

const UserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: users = [] } = useGetUsersQuery();
  const currentUser = users.find(u => u._id === id);

  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'user'
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        role: currentUser.role || 'user'
      });
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser({ id, ...formData }).unwrap();
      toast.success('کاربر با موفقیت ویرایش شد');
      navigate('/admin/users');
    } catch (err) {
      toast.error(err.data?.message || 'خطا در ویرایش کاربر');
    }
  };

  if (!currentUser) {
    return <div className="text-center py-20 text-xl">کاربر یافت نشد</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">ویرایش کاربر</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">نام و نام خانوادگی</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">ایمیل</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">شماره موبایل</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            placeholder="اختیاری"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">نقش کاربر</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
          >
            <option value="user">کاربر عادی</option>
            <option value="admin">ادمین</option>
          </select>
        </div>

        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-70"
          >
            {isLoading ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/users')}
            className="bg-gray-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-600"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;