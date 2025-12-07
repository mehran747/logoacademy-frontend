// src/pages/Admin/UsersManagement.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmDeleteModal from '../../components/ui/ConfirmDeleteModal';
import { useGetUsersQuery, useDeleteUserMutation } from '../../services/adminApi';
import toast from 'react-hot-toast';
import { FiMail, FiPhone, FiUser, FiTrash2, FiEdit } from 'react-icons/fi';

const UsersManagement = () => {
  const { data: users = [], isLoading } = useGetUsersQuery();
  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    userId: null,
    userName: ''
  });

  const openDeleteModal = (id, name) => {
    setDeleteModal({ isOpen: true, userId: id, userName: name });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, userId: null, userName: '' });
  };

  const confirmDelete = async () => {
    try {
      await deleteUser(deleteModal.userId).unwrap();
      toast.success('کاربر با موفقیت حذف شد');
      closeDeleteModal();
    } catch (err) {
      toast.error(err.data?.message || 'خطا در حذف کاربر');
    }
  };

  if (isLoading) return <div className="text-center py-20 text-xl">در حال بارگذاری کاربران...</div>;

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold mb-8">مدیریت کاربران ({users.length})</h1>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">نام</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">ایمیل</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">تلفن</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">نقش</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">دوره‌ها</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-5 flex items-center gap-3">
                    <FiUser className="text-indigo-600" />
                    <span className="font-medium">{user.name}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <FiMail className="text-gray-500" />
                      {user.email}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {user.phone ? (
                      <div className="flex items-center gap-2">
                        <FiPhone className="text-green-600" />
                        {user.phone}
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      user.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role === 'admin' ? 'ادمین' : 'کاربر'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center font-bold text-indigo-600">
                    {user.enrolledCourses?.length || 0}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/admin/users/edit/${user._id}`}
                        className="text-blue-600 hover:text-blue-800 transition"
                      >
                        <FiEdit className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => openDeleteModal(user._id, user.name)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal تأیید حذف کاربر */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title={deleteModal.userName}
        loading={deleting}
      />
    </>
  );
};

export default UsersManagement;