// src/pages/Admin/UserDetail.jsx
import { useParams, Link } from 'react-router-dom';
// import { useGetUserEnrollmentsQuery, useUpdateEnrollmentStatusMutation } from '../../services/adminApi';
import { FiArrowRight, FiPhone, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const UserDetail = () => {
  const { userId } = useParams();
  // const { data, isLoading } = useGetUserEnrollmentsQuery(userId);
  const [updateStatus] = useUpdateEnrollmentStatusMutation();

  const handleStatus = async (enrollmentId, status) => {
    try {
      await updateStatus({ enrollmentId, status }).unwrap();
      toast.success('وضعیت بروز شد');
    } catch {
      toast.error('خطا در بروزرسانی');
    }
  };

  if (isLoading) return <div className="text-center py-20 text-2xl">در حال بارگذاری...</div>;
  if (!data) return <div>کاربر یافت نشد</div>;

  const { user, enrollments } = data;

  return (
    <div>
      <Link to="/admin" className="flex items-center gap-2 text-indigo-600 hover:underline mb-8">
        بازگشت به لیست کاربران
      </Link>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-10">
        <div className="flex items-center gap-8">
          <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-800">{user.name}</h1>
            <div className="mt-4 space-y-2 text-lg text-gray-700">
              <p>ایمیل: {user.email}</p>
              <p>تلفن: {user.phone || 'ثبت نشده'}</p>
              <p>تاریخ ثبت‌نام: {new Date(user.createdAt).toLocaleDateString('fa-IR')}</p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-8">درخواست‌های ثبت‌نام ({enrollments.length})</h2>

      <div className="space-y-6">
        {enrollments.map((e) => (
          <div key={e._id} className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-indigo-700">{e.course.title}</h3>
                <p className="text-gray-600 mt-2">
                  {e.course.price} • {e.course.duration} • سطح: {e.course.level}
                </p>
                <p className="text-sm text-gray-500 mt-3">
                  تاریخ درخواست: {new Date(e.requestedAt).toLocaleDateString('fa-IR')}
                </p>
              </div>

              <div className="text-center">
                <span className={`inline-block px-8 py-4 rounded-full text-white font-bold text-lg mb-4
                  ${e.status === 'pending' ? 'bg-yellow-500' : e.status === 'contacted' ? 'bg-blue-500' : 'bg-green-500'}`}>
                  {e.status === 'pending' ? 'در انتظار تماس' : 
                   e.status === 'contacted' ? 'تماس گرفته شد' : 'ثبت‌نام شد'}
                </span>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleStatus(e._id, 'contacted')}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                  >
                    تماس گرفته شد
                  </button>
                  <button
                    onClick={() => handleStatus(e._id, 'enrolled')}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                  >
                    ثبت‌نام شد
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDetail;