import { Link } from 'react-router-dom';
import { useGetAllCoursesQuery } from '../services/courseApi';

const Courses = () => {
  const { data: courses = [], isLoading, error } = useGetAllCoursesQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">در حال بارگذاری دوره‌ها...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600 text-xl">خطا در دریافت دوره‌ها</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            همه دوره‌های آموزشی
          </h1>
          <p className="text-xl text-gray-600">
            بیش از ۵۰,۰۰۰ دانشجو تا به امروز با ما رشد کردن
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div
              key={course._id || course.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {course.title.split(" ")[1] || "دوره"}
              </div>

              <div className="p-5 space-y-4">
                <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
                  {course.title}
                </h3>
                <div className="flex items-center text-sm text-gray-600">
                  <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                  <span>{course.students?.toLocaleString() || 0} دانشجو</span>
                </div>

                <Link
                  to={`/courses/${course._id || course.id}`}
                  className="block w-full text-center bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
                >
                  مشاهده جزئیات
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;