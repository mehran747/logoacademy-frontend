// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import certificate1 from '../../assets/images/zarin.png'; // بعداً عکس‌ها رو بذار
import certificate2 from '../../assets/images/enemad.webp';

const Footer = () => {
  const courses = [
    "آموزش React از صفر تا صد",
    "دوره Node.js حرفه‌ای",
    "طراحی UI/UX با Figma",
    "آموزش Tailwind CSS",
    "مستر کلاس Next.js 14"
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* ستون 1: توضیحات */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-indigo-400">لوگوآکادمی</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              ما در لوگوآکادمی با بیش از ۱۰ سال تجربه در آموزش برنامه‌نویسی، 
              بهترین دوره‌های کاربردی و پروژه‌محور رو برای تبدیل شدن شما به یک توسعه‌دهنده حرفه‌ای ارائه می‌دیم.
              همراه ما باشید تا آینده‌تون رو بسازید.
            </p>
          </div>

          {/* ستون 2: لینک‌های سایت */}
          <div>
            <h4 className="text-lg font-semibold mb-5 text-indigo-400">لینک‌های مفید</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-indigo-400 transition">خانه</Link></li>
              <li><Link to="/courses" className="hover:text-indigo-400 transition">دوره‌های ما</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400 transition">درباره ما</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition">تماس با ما</Link></li>
            </ul>
          </div>

          {/* ستون 3: دوره‌های محبوب */}
          <div>
            <h4 className="text-lg font-semibold mb-5 text-indigo-400">دوره‌های محبوب</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              {courses.map((course, index) => (
                <li key={index} className="hover:text-indigo-400 transition cursor-pointer">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* ستون 4: گواهینامه‌ها */}
          <div>
            <h4 className="text-lg font-semibold mb-5 text-indigo-400">گواهینامه‌های معتبر</h4>
            <div className="flex flex-col sm:flex-row gap-4">
              <img src={certificate1} alt="گواهینامه 1" className="w-28 h-20 object-contain bg-white rounded-lg p-2 shadow-lg" />
              <img src={certificate2} alt="گواهینامه 2" className="w-28 h-20 object-contain bg-white rounded-lg p-2 shadow-lg" />
            </div>
          </div>
        </div>

        {/* خط کپی‌رایت */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          © ۱۴۰۴ لوگوآکادمی - تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
};

export default Footer;