// src/pages/Admin/EnrollmentsManagement.jsx
import { useState } from 'react';
import { useGetEnrollmentsQuery, useUpdateEnrollmentStatusMutation } from '../../services/adminApi';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiCalendar, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const statusConfig = {
  pending: { color: 'bg-yellow-100 text-yellow-800', icon: FiClock, label: 'در انتظار' },
  confirmed: { color: 'bg-green-100 text-green-800', icon: FiCheckCircle, label: 'تأیید شده' },
  cancelled: { color: 'bg-red-100 text-red-800', icon: FiXCircle, label: 'رد شده' },
};

const EnrollmentsManagement = () => {
  const { data: rawUsers = [], isLoading, refetch } = useGetEnrollmentsQuery();
  const [updateStatus, { isLoading: updating }] = useUpdateEnrollmentStatusMutation();

  // تبدیل داده‌ها به فرمت تخت (flat)
  const enrollments = rawUsers.flatMap(user =>
    user.enrolledCourses.map(enrollment => ({
      ...enrollment,
      userInfo: {
        name: user.name,
        email: user.email,
        phone: user.phone || '—',
      },
    }))
  );

  // فیلتر فقط درخواست‌های pending + نمایش همه وضعیت‌ها
  const pendingEnrollments = enrollments.filter(e => e.status === 'pending');
  const allEnrollments = enrollments; // بعداً می‌تونی فیلتر کنی

  const handleStatusChange = async (enrollmentId, newStatus) => {
    try {
      await updateStatus({ id: enrollmentId, status: newStatus }).unwrap();
      toast.success(
        newStatus === 'confirmed' ? 'درخواست تأیید شد' :
        newStatus === 'cancelled' ? 'درخواست رد شد' :
        'درخواست به حالت انتظار برگشت'
      );
      refetch();
    } catch (err) {
      toast.error('خطا در تغییر وضعیت');
    }
  };

  if (isLoading) return <div className="text-center py-20 text-xl">در حال بارگذاری...</div>;

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">مدیریت درخواست‌های ثبت‌نام ({enrollments.length})</h1>

      {enrollments.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-16 text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
            <FiClock className="w-10 h-10 text-gray-500" />
          </div>
          <p className="text-xl text-gray-600">هنوز هیچ درخواستی ثبت نشده است</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {enrollments.map((enrollment) => {
            const StatusIcon = statusConfig[enrollment.status].icon;
            return (
              <div
                key={enrollment._id}
                className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 ${
                  enrollment.status === 'pending' ? 'border-yellow-500' :
                  enrollment.status === 'confirmed' ? 'border-green-500' : 'border-red-500'
                }`}
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* اطلاعات کاربر */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <FiUser className="text-indigo-600" />
                      <span className="font-bold text-lg">{enrollment.userInfo.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <FiMail className="text-sm" />
                      <span>{enrollment.userInfo.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <FiPhone className="text-sm" />
                      <span>{enrollment.userInfo.phone}</span>
                    </div>
                  </div>

                  {/* اطلاعات دوره */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-xl text-indigo-700">
                      {enrollment.course.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiCalendar />
                      <span>{new Date(enrollment.requestedAt).toLocaleDateString('fa-IR')}</span>
                    </div>
                  </div>

                  {/* وضعیت و دکمه‌ها */}
                  <div className="flex flex-col justify-between items-end">
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig[enrollment.status].color}`}>
                      <StatusIcon />
                      <span className="font-bold">{statusConfig[enrollment.status].label}</span>
                    </div>

                    {enrollment.status !== 'pending' && (
                      <button
                        onClick={() => handleStatusChange(enrollment._id, 'pending')}
                        disabled={updating}
                        className="mt-4 text-sm text-blue-600 hover:text-blue-800 underline"
                      >
                        برگرداندن به حالت انتظار
                      </button>
                    )}

                    {enrollment.status === 'pending' && (
                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => handleStatusChange(enrollment._id, 'confirmed')}
                          disabled={updating}
                          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 text-sm"
                        >
                          <FiCheckCircle /> تأیید
                        </button>
                        <button
                          onClick={() => handleStatusChange(enrollment._id, 'cancelled')}
                          disabled={updating}
                          className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2 text-sm"
                        >
                          <FiXCircle /> رد کردن
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EnrollmentsManagement;