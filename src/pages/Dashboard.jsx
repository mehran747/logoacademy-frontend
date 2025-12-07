// src/pages/Dashboard.jsx
import { useSelector } from 'react-redux';
import { useGetMyCoursesQuery, useCancelEnrollmentMutation } from '../services/authApi';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiClock, FiUserCheck, FiTrash2, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { data: enrolled = [], isLoading, refetch } = useGetMyCoursesQuery(undefined, {
    skip: !user,
  });

  const [cancelEnrollment, { isLoading: canceling }] = useCancelEnrollmentMutation();

  const handleCancel = async (courseId) => {
    if (!window.confirm('آیا مطمئن هستید که می‌خواهید درخواست این دوره را لغو کنید؟')) {
      return;
    }

    try {
      await cancelEnrollment(courseId).unwrap();
      toast.success('درخواست با موفقیت لغو شد');
      refetch(); // بروزرسانی لیست
    } catch (err) {
      toast.error(err.data?.message || 'خطا در لغو درخواست');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">لطفاً ابتدا وارد شوید</h1>
          <Link to="/auth" className="text-indigo-600 underline text-lg">ورود / ثبت‌نام</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* هدر خوش‌آمدگویی */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl p-10 mb-12 text-center md:text-right"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            سلام، {user.name.split(' ')[0]} عزیز
          </h1>
          <p className="text-xl text-gray-600">
            اینجا می‌تونی دوره‌هایی که درخواست دادی رو مدیریت کنی
          </p>
        </motion.div>

        {/* وضعیت لودینگ */}
        {isLoading ? (
          <div className="text-center py-32">
            <div className="inline-block w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-6 text-xl text-gray-600">در حال بارگذاری دوره‌ها...</p>
          </div>
        ) : enrolled.length === 0 ? (
          /* وقتی هیچ دوره‌ای ندارد */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-20 text-center"
          >
            <FiBookOpen className="w-28 h-28 text-gray-300 mx-auto mb-8" />
            <h2 className="text-4xl font-bold text-gray-700 mb-6">هنوز دوره‌ای انتخاب نکردی!</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              همین الان برو و اولین دوره‌ات رو انتخاب کن. تیم ما در اسرع وقت با شما تماس می‌گیره
            </p>
            <Link
              to="/courses"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:shadow-2xl transform hover:scale-105 transition"
            >
              مشاهده همه دوره‌ها
            </Link>
          </motion.div>
        ) : (
          /* لیست دوره‌های درخواستی */
          <div>
            <h2 className="text-4xl font-bold mb-12 text-center md:text-right text-gray-800">
              دوره‌های درخواستی شما ({enrolled.length})
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {enrolled.map((item, index) => {
                const course = item.course;
                return (
                  <motion.div
  key={course._id}
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.1 }}
  className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
>
  {/* تصویر دوره */}
  <div className="h-56 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
    <span className="text-4xl font-bold text-white z-10">
      {course.title.split(' ')[0]}
    </span>
    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition"></div>
  </div>

  {/* محتوای کارت */}
  <div className="p-7 space-y-5">
    <h3 className="text-2xl font-bold text-gray-800 line-clamp-2">
      {course.title}
    </h3>

    <div className="space-y-3">
      <div className="flex items-center text-gray-600">
        <FiClock className="ml-3 text-indigo-600" />
        <span>{course.duration}</span>
      </div>

      <div className="flex items-center text-green-600 font-semibold">
        <FiUserCheck className="ml-3" />
        <span>
          درخواست در {new Date(item.requestedAt).toLocaleDateString('fa-IR')}
        </span>
      </div>
    </div>

    {/* نمایش وضعیت درخواست */}
    <div className="pt-4 border-t border-gray-200">
      {item.status === 'pending' && (
        <p className="text-yellow-600 font-bold flex items-center gap-2 text-lg">
          <FiClock className="animate-pulse" />
          در انتظار تأیید کارشناس
        </p>
      )}
      {item.status === 'confirmed' && (
        <p className="text-green-600 font-bold flex items-center gap-2 text-lg">
          <FiCheckCircle />
          درخواست شما تأیید شد! به زودی با شما تماس می‌گیریم
        </p>
      )}
      {item.status === 'cancelled' && (
        <p className="text-red-600 font-bold flex items-center gap-2 text-lg">
          <FiXCircle />
          متأسفانه درخواست شما رد شد
        </p>
      )}
    </div>

    {/* دکمه‌ها */}
    <div className="flex gap-3 pt-4">
      <Link
        to={`/courses/${course._id}`}
        className="flex-1 text-center bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition"
      >
        مشاهده دوره
      </Link>

      {/* فقط اگر pending باشه دکمه لغو نشون بده */}
      {item.status === 'pending' && (
        <button
          onClick={() => handleCancel(course._id)}
          disabled={canceling}
          className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition disabled:opacity-70 flex items-center justify-center gap-2"
        >
          <FiTrash2 className="w-5 h-5" />
          {canceling ? 'در حال لغو...' : 'لغو درخواست'}
        </button>
      )}
    </div>
  </div>
</motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;