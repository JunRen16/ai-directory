// src/components/SubmitToolModal.jsx

// 我们用 'prop-types' 来定义组件的 props，这是个好习惯
// 你可能需要安装它: npm install prop-types
import PropTypes from 'prop-types';

function SubmitToolModal({ isOpen, onClose }) {
  // 如果 isOpen 是 false，就什么也不渲染
  if (!isOpen) return null;

  // 阻止点击表单时关闭 Modal
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    // 1. 灰色背景遮罩
    //    它会在点击时调用 onClose 来关闭
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* 2. Modal 弹窗本身 */}
      <div 
        className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-white rounded-xl shadow-2xl w-full max-w-md m-4 p-6"
        onClick={handleModalClick}
      >
        {/* 3. 弹窗 Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Submit a Tool</h2>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* 4. 弹窗表单 */}
        <form className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
              <input type="text" className="form-input mt-1 block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] focus:ring-primary/50 focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
              <input type="text" className="form-input mt-1 block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] focus:ring-primary/50 focus:border-primary" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
            <input type="email" className="form-input mt-1 block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222944] focus:ring-primary/50 focus:border-primary" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">AI Tool URL</label>
            <input type="url" placeholder="https://example.com" className="form-input mt-1 block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] focus:ring-primary/50 focus:border-primary" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Reason for Recommendation (Optional)</label>
            <textarea className="form-textarea mt-1 block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] focus:ring-primary/50 focus:border-primary" rows="3"></textarea>
          </div>

          {/* 5. 提交按钮 */}
          <button 
            type="submit" 
            className="w-full flex items-center justify-center rounded-lg h-11 px-5 bg-primary text-white text-sm font-bold tracking-[0.015em] hover:bg-primary/90 transition-colors"
          >
            Submit Tool
          </button>
        </form>
      </div>
    </div>
  );
}

// 6. 定义 Props 类型 (好习惯)
SubmitToolModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default SubmitToolModal;