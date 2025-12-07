// src/pages/Admin/CoursesManagement.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmDeleteModal from '../../components/ui/ConfirmDeleteModal';
import { 
  useGetAdminCoursesQuery, 
  useDeleteCourseMutation 
} from '../../services/adminApi';
import toast from 'react-hot-toast';

const CoursesManagement = () => {
  const { data: courses = [], isLoading } = useGetAdminCoursesQuery();
  const [deleteCourse, { isLoading: deleting }] = useDeleteCourseMutation();

  // حالت‌های Modal
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    courseId: null,
    courseTitle: ''
  });

  const openDeleteModal = (id, title) => {
    setDeleteModal({ isOpen: true, courseId: id, courseTitle: title });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, courseId: null, courseTitle: '' });
  };

  const confirmDelete = async () => {
    try {
      await deleteCourse(deleteModal.courseId).unwrap();
      toast.success('دوره با موفقیت حذف شد');
      closeDeleteModal();
    } catch (err) {
      toast.error('خطا در حذف دوره');
    }
  };

  if (isLoading) return <div className="text-center py-20 text-xl">در حال بارگذاری...</div>;

  return (
    <>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">مدیریت دوره‌ها ({courses.length})</h1>
          <Link
            to="/admin/courses/new"
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition"
          >
            افزودن دوره جدید
          </Link>
        </div>

        <div className="grid gap-6">
          {courses.map(course => (
            <div key={course._id} className="bg-white p-6 rounded-xl shadow-lg flex justify-between items-center hover:shadow-xl transition">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                <p className="text-gray-600 mt-1">
                  {course.price} • {course.duration} • {course.students?.toLocaleString()} دانشجو
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/admin/courses/edit/${course._id}`}
                  className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  ویرایش
                </Link>
                <button
                  onClick={() => openDeleteModal(course._id, course.title)}
                  className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 transition"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal تأیید حذف */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title={deleteModal.courseTitle}
        loading={deleting}
      />
    </>
  );
};

export default CoursesManagement;