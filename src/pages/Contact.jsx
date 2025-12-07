// src/pages/Contact.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('پیام شما با موفقیت ارسال شد! به زودی با شما تماس می‌گیریم');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-12">تماس با ما</h1>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* فرم تماس */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-6">ارسال پیام</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500"
              />
              <input
                type="email"
                placeholder="ایمیل"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500"
              />
              <input
                type="tel"
                placeholder="شماره تماس"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500"
              />
              <textarea
                rows="6"
                placeholder="پیام شما..."
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500"
              ></textarea>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition">
                ارسال پیام
              </button>
            </form>
          </div>

          {/* اطلاعات تماس */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-6">راه‌های ارتباطی</h3>
              <div className="space-y-5 text-lg">
                <div className="flex items-center">
                  <span className="ml-4">۰۹۱۲-۳۴۵-۶۷۸۹</span>
                  <span>تلفن پشتیبانی:</span>
                </div>
                <div className="flex items-center">
                  <span className="ml-4">info@logoacademy.ir</span>
                  <span>ایمیل:</span>
                </div>
                <div className="flex items-center">
                  <span className="ml-4">تهران، میدان ونک</span>
                  <span>آدرس:</span>
                </div>
              </div>
            </div>

            <div className="bg-indigo-600 text-white rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">ساعات پاسخگویی</h3>
              <p className="text-lg">شنبه تا چهارشنبه: ۹ صبح تا ۸ شب</p>
              <p className="text-lg">پنجشنبه: ۹ صبح تا ۵ عصر</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;