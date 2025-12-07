// src/pages/Admin/CourseForm.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateCourseMutation, useUpdateCourseMutation, useGetAdminCoursesQuery } from '../../services/adminApi';
import toast from 'react-hot-toast';

const CourseForm = () => {
  const { id } = useParams(); // اگر id باشه → ویرایش، اگر نه → اضافه کردن
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: courses = [] } = useGetAdminCoursesQuery();
  const currentCourse = courses.find(c => c._id === id);

  const [createCourse, { isLoading: creating }] = useCreateCourseMutation();
  const [updateCourse, { isLoading: updating }] = useUpdateCourseMutation();

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    price: '',
    duration: '',
    level: 'مبتدی',
    students: 0,
    description: '',
    tags: '',
    video: '',
  });

  useEffect(() => {
    if (isEdit && currentCourse) {
      setFormData({
        title: currentCourse.title || '',
        subtitle: currentCourse.subtitle || '',
        price: currentCourse.price || '',
        duration: currentCourse.duration || '',
        level: currentCourse.level || 'مبتدی',
        students: currentCourse.students || 0,
        description: currentCourse.description || '',
        tags: currentCourse.tags?.join(', ') || '',
        video: currentCourse.video || '',
      });
    }
  }, [isEdit, currentCourse]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      students: Number(formData.students),
    };

    try {
      if (isEdit) {
        await updateCourse({ id, ...data }).unwrap();
        toast.success('دوره با موفقیت ویرایش شد');
      } else {
        await createCourse(data).unwrap();
        toast.success('دوره جدید با موفقیت اضافه شد');
      }
      navigate('/admin/courses');
    } catch (err) {
      toast.error(err.data?.message || 'خطایی رخ داد');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {isEdit ? 'ویرایش دوره' : 'افزودن دوره جدید'}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="عنوان دوره"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            required
          />
          <input
            type="text"
            placeholder="زیرعنوان"
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <input
            type="text"
            placeholder="قیمت (مثل: ۲,۴۹۰,۰۰۰ تومان)"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            required
          />
          <input
            type="text"
            placeholder="مدت زمان (مثل: ۸۰ ساعت)"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
            required
          />
          <select
            value={formData.level}
            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
            className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
          >
            <option>مبتدی</option>
            <option>متوسط</option>
            <option>حرفه‌ای</option>
            <option>مبتدی تا پیشرفته</option>
          </select>
        </div>

        <textarea
          rows={5}
          placeholder="توضیحات کامل دوره"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
          required
        />

        <input
          type="text"
          placeholder="تگ‌ها (با کاما جدا کنید: React, Next.js, پروژه‌محور)"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
        />

        <input
          type="url"
          placeholder="لینک ویدیو یوتیوب (embed)"
          value={formData.video}
          onChange={(e) => setFormData({ ...formData, video: e.target.value })}
          className="w-full px-5 py-4 border rounded-xl focus:border-indigo-500 outline-none"
        />

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={creating || updating}
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-70"
          >
            {creating || updating ? 'در حال ذخیره...' : isEdit ? 'ذخیره تغییرات' : 'اضافه کردن دوره'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/courses')}
            className="bg-gray-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-600"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;