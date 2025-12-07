// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGetAllCoursesQuery } from '../services/courseApi';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FiPlayCircle, FiUsers, FiAward, FiClock, FiStar } from 'react-icons/fi';

const Home = () => {
  const { data: courses = [], isLoading } = useGetAllCoursesQuery();

  // دوره‌های محبوب (۵ تایی با بیشترین دانشجو)
  const popularCourses = [...courses]
    .sort((a, b) => (b.students || 0) - (a.students || 0))
    .slice(0, 6);

  const testimonials = [
    { name: "سارا احمدی", role: "توسعه‌دهنده فرانت‌اند", text: "بهترین دوره React که تا حالا دیدم! واقعاً پروژه‌محور و کاربردی بود.", rating: 5 },
    { name: "محمد رضایی", role: "دانشجوی ارشد", text: "با دوره Tailwind تو ۲ هفته تونستم ۳ تا پروژه حرفه‌ای تحویل بدم!", rating: 5 },
    { name: "نیما کریمی", role: "فریلنسر", text: "پشتیبانی ۲۴ ساعته و کیفیت تدریس فوق‌العاده. واقعاً ارزشش رو داشت.", rating: 5 },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            آینده‌ات رو با لوگوآکادمی بساز
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-indigo-100 max-w-4xl mx-auto"
          >
            بیش از ۵۰,۰۰۰ دانشجو با دوره‌های پروژه‌محور و پشتیبانی ۲۴ ساعته ما، شغل رویایی‌شون رو ساختن
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link
              to="/courses"
              className="bg-white text-indigo-600 px-10 py-5 rounded-xl text-xl font-bold hover:bg-gray-100 transition shadow-lg"
            >
              شروع یادگیری رایگان
            </Link>
            <button className="border-2 border-white px-10 py-5 rounded-xl text-xl font-bold hover:bg-white/10 transition backdrop-blur">
              <FiPlayCircle className="inline ml-3 text-3xl" />
              تماشای ویدیو معرفی
            </button>
          </motion.div>
        </div>
      </section>

      {/* آمار متحرک */}
      <section className="bg-white py-16 border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: FiUsers, end: 50000, suffix: "+", label: "دانشجو" },
            { icon: FiAward, end: 120, suffix: "+", label: "دوره آموزشی" },
            { icon: FiStar, end: 98, suffix: "%", label: "رضایت" },
            { icon: FiClock, end: 10, suffix: " سال", label: "تجربه" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="space-y-3"
            >
              <stat.icon className="w-12 h-12 mx-auto text-indigo-600" />
              <div className="text-4xl font-bold text-gray-800">
                <CountUp end={stat.end} duration={3} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* دوره‌های محبوب */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">دوره‌های محبوب</h2>
            <p className="text-xl text-gray-600">هزاران نفر با این دوره‌ها شغلشون رو عوض کردن</p>
          </div>

          {isLoading ? (
            <div className="text-center py-20 text-2xl">در حال بارگذاری...</div>
          ) : (
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              autoplay={{ delay: 4000 }}
              pagination={{ clickable: true }}
              className="pb-12"
            >
              {popularCourses.map((course) => (
                <SwiperSlide key={course._id}>
                  <Link to={`/courses/${course._id}`} className="block">
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
                    >
                      <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <span className="text-3xl font-bold text-white">{course.title.split(" ")[1]}</span>
                      </div>
                      <div className="p-6 space-y-4">
                        <h3 className="text-xl font-bold line-clamp-2">{course.title}</h3>
                        <div className="flex items-center text-sm text-gray-600">
                          <FiUsers className="ml-2" />
                          {course.students?.toLocaleString() || 0} دانشجو
                        </div>
                        <div className="text-indigo-600 font-bold text-lg">{course.price}</div>
                      </div>
                    </motion.div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>

      {/* چرا لوگوآکادمی؟ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">چرا لوگوآکادمی؟</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "پروژه‌محور واقعی", desc: "هر دوره با پروژه کامل و قابل ارائه در رزومه" },
              { title: "پشتیبانی ۲۴ ساعته", desc: "هر سوالی داشتی، تیم ما در کمتر از ۱ ساعت جواب میده" },
              { title: "گواهینامه معتبر", desc: "گواهینامه پایان دوره برای رزومه و لینکدین" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl"
              >
                <div className="w-16 h-16 bg-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* نظرات دانشجوها */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">نظرات دانشجوها</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-xl"
              >
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div className="mr-4">
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA نهایی */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            آماده‌ای آینده‌ات رو تغییر بدی؟
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            همین الان اولین قدم رو بردار و به جمع ۵۰,۰۰۰+ موفق بپیوند
          </p>
          <Link
            to="/courses"
            className="inline-block bg-white text-indigo-600 px-12 py-6 rounded-xl text-2xl font-bold hover:bg-gray-100 transition shadow-2xl transform hover:scale-105"
          >
            شروع یادگیری رایگان
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;