// src/components/Layout.jsx
import { useState } from 'react'; // <-- 1. 导入 useState
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import SubmitToolModal from './SubmitToolModal'; // <-- 2. 导入你的新 Modal

function Layout() {
    const [isModalOpen, setIsModalOpen] = useState(false); // <-- 3. 添加这个 state
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // 4. 这段逻辑会处理所有滚动
        if (hash) {
        // 如果有哈希 (e.g., #creative-ai)
        const element = document.getElementById(hash.substring(1));
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        } else {
        // 如果没有哈希，就滚动到页面顶部
        window.scrollTo(0, 0);
        }
    }, [pathname, hash]); // 每次路径或哈希变化时都运行
  return (
    // 这是你 App.jsx 里的最外层 div
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            
            {/* 你的 HEADER 在这里 (注意 <a> 变成了 <Link>) */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-b-[#222949] px-4 sm:px-10 py-3">
              <div className="flex items-center gap-4 text-gray-800 dark:text-white">
                <div className="size-6 text-primary">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                  </svg>
                </div>
                <h2 className="text-gray-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">AI Tools Directory</h2>
              </div>
              <div className="hidden md:flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9">
                  {/*
                    !! 关键的修改 !!
                    <a> 变成了 <Link>
                    href="#" 变成了 to="/" (主页)
                    href="#" 变成了 to="/categories"
                    href="#" 变成了 to="/news"
                  */}
                  <Link className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" to="/">Home</Link>
                  <Link className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" to="/categories">Categories</Link>
                  <Link className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" to="/news">AI News</Link>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors" onClick={() => setIsModalOpen(true)}>
                  <span className="truncate">Submit a Tool</span>
                </button>
              </div>
              <div className="md:hidden">
                <button className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <span className="material-symbols-outlined">menu</span>
                </button>
              </div>
            </header>

            {/*
              !! 关键的占位符 !!
              你的页面 (HomePage, NewsPage, CategoryPage) 会被渲染到这里
            */}
            <Outlet />
            
            {/* 你的 FOOTER 在这里 */}
            <footer className="mt-10 py-8 border-t border-gray-200 dark:border-b-[#222949] text-center text-gray-500 dark:text-gray-400">
              <p className="text-sm">Helping you navigate the world of AI.</p>
              <p className="text-sm mt-2">
                Questions or suggestions? Email us at <a className="text-primary hover:underline" href="mailto:contact@aitoolsdirectory.com">contact@aitoolsdirectory.com</a>
              </p>
            </footer>
          </div>
          <SubmitToolModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
      </div>
    </div>
  );
}

export default Layout;