// src/pages/CourseDetail.jsx
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGetCourseByIdQuery } from '../services/courseApi';
import { useEnrollInCourseMutation, useGetMyCoursesQuery } from '../services/authApi';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock, FiUsers, FiTag, FiChevronDown } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const { data: course, isLoading, error } = useGetCourseByIdQuery(id);
  const [enrollInCourse, { isLoading: enrolling }] = useEnrollInCourseMutation();
  const { data: myCourses = [], refetch } = useGetMyCoursesQuery(undefined, { skip: !user });

  const [openSyllabus, setOpenSyllabus] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  // آیا کاربر قبلاً درخواست داده؟
  const isEnrolled = user && myCourses.some(c => c.course._id === course?._id);

  const handleEnroll = async () => {
    if (!user) {
      toast.error('لطفاً ابتدا وارد شوید');
      navigate('/auth');
      return;
    }

    try {
      await enrollInCourse(course._id).unwrap();
      toast.success('درخواست شما با موفقیت ثبت شد. کارشناس ما طی ۲۴ ساعت تماس می‌گیرد');
      refetch(); // بروزرسانی لیست دوره‌های کاربر
    } catch (err) {
      toast.error(err.data?.message || 'خطایی رخ داد');
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center text-2xl">در حال بارگذاری...</div>;
  if (error || !course) return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-3xl font-bold text-red-600 mb-4">دوره پیدا نشد!</h1>
        <Link to="/courses" className="text-indigo-600 underline text-lg">← بازگشت به دوره‌ها</Link>
      </div>
    </div>
  );

  return (
    <>
      {/* هدر دوره */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="350"
                src={course.video}
                title="ویدیو معرفی"
                allowFullScreen
                className="w-full aspect-video"
              />
            </div>
          </div>

          <div className="order-1 md:order-2 text-right">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl mb-8 text-indigo-100">{course.subtitle}</p>

            <div className="space-y-4 text-lg">
              <div className="flex items-center justify-end gap-3">
                <FiClock className="w-6 h-6" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center justify-end gap-3">
                <FiUsers className="w-6 h-6" />
                <span>{course.students?.toLocaleString() || 0} دانشجو</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-end mt-6">
              {course.tags?.map((tag, i) => (
                <span key={i} className="bg-white/20 px-4 py-2 rounded-full text-sm">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* محتوا + سایدبار */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-4 gap-10">
          {/* سایدبار */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <div className="text-3xl font-bold text-indigo-600 mb-4">{course.price}</div>

              <button
                onClick={handleEnroll}
                disabled={enrolling || isEnrolled}
                className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                  isEnrolled
                    ? 'bg-gray-500 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700'
                }`}
              >
                {isEnrolled
                  ? 'لطفاً منتظر تماس کارشناس ما باشید'
                  : enrolling
                  ? 'در حال ثبت درخواست...'
                  : 'درخواست شرکت در دوره'}
              </button>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div className="flex justify-between"><span>مدت دوره:</span><span className="font-semibold">{course.duration}</span></div>
                <div className="flex justify-between"><span>سطح:</span><span className="font-semibold">{course.level}</span></div>
                <div className="flex justify-between"><span>پشتیبانی:</span><span className="font-semibold text-green-600">دارد</span></div>
              </div>
            </div>
          </aside>

          {/* محتوای اصلی */}
          <div className="lg:col-span-3 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">جزئیات دوره</h2>
              <p className="text-lg text-gray-700 leading-8">{course.description}</p>
            </div>

            {/* سرفصل‌ها و سوالات متداول — همون کد قبلی */}
            {/* ... (همون کد قبلیت رو اینجا نگه دار) */}
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseDetail;