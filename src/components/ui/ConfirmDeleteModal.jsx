// src/components/ui/ConfirmDeleteModal.jsx
import { FiTrash2, FiX } from 'react-icons/fi';

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, title, loading = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-200">
        {/* هدر */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <FiTrash2 className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">حذف دوره</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
            disabled={loading}
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        {/* بدنه */}
        <div className="mb-8">
          <p className="text-gray-700 leading-relaxed">
            آیا از حذف دوره زیر مطمئن هستید؟
          </p>
          <p className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 font-bold text-lg">
            {title}
          </p>
          <p className="mt-4 text-sm text-gray-500">
            این عملیات قابل بازگشت نیست و تمام اطلاعات دوره برای همیشه حذف می‌شود.
          </p>
        </div>

        {/* دکمه‌ها */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 py-3 px-6 border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition"
          >
            انصراف
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 py-3 px-6 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                در حال حذف...
              </>
            ) : (
              <>
                <FiTrash2 />
                بله، حذف کن
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;