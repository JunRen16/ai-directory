// src/pages/HomePage.jsx

// 关键修复 #1: 导入 Link
import { Link } from 'react-router-dom';

// 假数据数组（保持不变）
const trendingTools = [
  { 
    id: 1,
    name: 'AI Tool One', 
    description: 'A short, one-line description about the tool.', 
    tag: '💰 Premium', 
    tagClassName: 'font-semibold text-[#F59E0B]',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA11wUlySdkb4OpMHtvDoYw5km4QeV2aEeum7jQO1DSkMYby8drJn90u7otNYAuxK3EIDUPcDLWQIokgCq3pHpaZlwlnx5BqzldtGGKq64KrADONJlHbbgArMXNeT0GzyCdxO2ZdW4bY1FQ9vKQUrqA-zCJ04NjGjVw9J8DL3fm5OVc7gtOvkIw4rYd6rV2n3ZbBREf9iRj3j7w9zA4H29HPCkAhjzbfxs_rUO18SM-H1aTPRb6z0p3RLcLBnhWfHaCDF388hThmnSu' 
  },
  { 
    id: 2,
    name: 'AI Tool Two', 
    description: 'A short, one-line description about the tool.', 
    tag: '🔄 Freemium',
    tagClassName: 'font-semibold text-[#10B981]',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2FDNUnZ2kl8yLvoWQOlgpQNWxssP5KlC-RWB9WlPA7pKcVocodD2gZOM0W1eg39Bjzb82PN4fbm-nR13VyYjgREUD3gLFVbvZ-30FjoQxveWGHyHqdVTnNXiNLzykS-kuvZGS9ls5kI9MwNf1Iiy7ScWQIw6MjZsh8p0s7j7LqnRSJ4J2OFUTpEarFnMAkbi6Q2KNclBE_O86boxgsbADh_XQ3ifTIIRpGfBlJ6IQQ989mv2x9aLXQ2NbhnEJehSl3hqUid_lZ9j7'
  },
  { 
    id: 3,
    name: 'AI Tool Three', 
    description: 'A short, one-line description about the tool.', 
    tag: '🆓 Free',
    tagClassName: 'font-semibold text-[#3B82F6]',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1Fc2KNAfkctmsLYXN_BdFPPGOZVCS5O9UvFPByF5j-sT76e6Xqd5FgoX2pwDBC9Le71KGzTmHPPlUlO5bIZbI15SutTk8ZeRNV6ygWAEU1cbouZJSVf-eUASbA35c9Nwn7CvkeFj5wqX3bW0cIxJrBL-UTtFU8K428DgxQU2cZrgzWJh6_DjW8-efdCd1s_ip0yyz9GRXdXYIqYCdW7DTtd3dvWC9PazS9MhNjpaiJVOjSGod4I7b7KlW7lOMpr0C7lTqlegejrON'
  },
  { 
    id: 4,
    name: 'AI Tool Four', 
    description: 'A short, one-line description about the tool.', 
    tag: '🆕 New',
    tagClassName: 'font-semibold text-[#EC4899]',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzMF6Z-VuFqvIuISlc2nrgYTFPjpLe-lLGaYMN1wL4ywO8M5X6xVxKXTF4QGhQpwXlMrRdlUvR-uZsqtH32Qrd_KwmoK1_WgCAh5g2x5AK98iSyhXGKbf_H52qj1k4h46RUjzTcWN_wbKkVXpHJKlsHxdAGQ-3lLeK4J4tZ5-oER-ZrSdDM8FMjLrMy9wXGF-st3W0fM2rjdlnlA8OrcRqU-4Lq6m8SA0n5mVmS5XOGMZxjSq8DHy_y7yAd7ranrMxYo3XftWzqwm2'
  }
];

function HomePage() {
  return (
    // 关键修复 #2: 
    // 我们只返回 <main> ... </main> 
    // 删掉了所有外层的 <div>、<header> 和 <footer>
    <main className="flex flex-col gap-10 md:gap-16">
      
      {/* 搜索框部分 */}
      <div className="px-4 py-10">
        <div className="flex flex-col gap-6 items-center text-center">
          <div className="flex flex-col gap-2">
            <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">Find Your Perfect AI Tool</h1>
            <h2 className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal sm:text-lg">Explore our curated directory of AI tools across dozens of categories.</h2>
          </div>
          <div className="w-full max-w-[560px] flex flex-col gap-4">
            <label className="flex flex-col min-w-40 h-14 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
                <div className="text-gray-400 dark:text-gray-500 flex bg-white dark:bg-[#222949] items-center justify-center pl-4 rounded-l-xl border border-gray-200 dark:border-gray-700 border-r-0">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-none text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] h-full placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 text-base font-normal leading-normal" placeholder="Search for AI tools..." defaultValue=""/>
                <div className="flex items-center justify-center rounded-r-xl border-l-0 bg-white dark:bg-[#222949] pr-2 border border-gray-200 dark:border-gray-700 border-l-0">
                  <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 sm:h-11 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                    <span className="truncate">Search</span>
                  </button>
                </div>
              </div>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 text-left">
              <div className="relative w-full">
                <select className="form-select w-full appearance-none cursor-pointer rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] py-2 pl-3 pr-8 text-sm text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option >Pricing Model</option>
                  <option>Free</option>
                  <option>Freemium</option>
                  <option>Premium</option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">expand_more</span>
              </div>
              <div className="relative w-full">
                <select className="form-select w-full appearance-none cursor-pointer rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] py-2 pl-3 pr-8 text-sm text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option >Free Trial</option>
                  <option>Any</option>
                  <option>7 days</option>
                  <option>14 days</option>
                  <option>30 days</option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">expand_more</span>
              </div>
              <div className="relative w-full">
                <select className="form-select w-full appearance-none cursor-pointer rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] py-2 pl-3 pr-8 text-sm text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option >Release Date</option>
                  <option>Newest</option>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last year</option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">expand_more</span>
              </div>
              <div className="relative w-full">
                <select className="form-select w-full appearance-none cursor-pointer rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#222949] py-2 pl-3 pr-8 text-sm text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <option >Filter by Category</option>
                    <option>Creative AI</option>
                    <option>Content & Writing</option>
                    <option>AI Assistants</option>
                    <option>LLMs</option>
                    {/* ... 你可以添加更多 ... */}
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">expand_more</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* "Trending AIs" 部分 */}
      <div>
        <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">🔥 Trending AIs</h2>
        <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-stretch p-4 gap-4">
            {trendingTools.map((tool) => (
              <div key={tool.id} className="flex h-full flex-1 flex-col gap-4 rounded-xl min-w-64 p-4 bg-white dark:bg-slate-900/40 border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:-translate-y-1 transition-all">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                  data-alt={`Abstract gradient for ${tool.name}`} 
                  style={{ backgroundImage: `url("${tool.imageUrl}")` }}
                ></div>
                <div>
                  <p className="text-gray-800 dark:text-white text-base font-bold leading-normal">{tool.name}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
                    {tool.description} 
                    <span className={tool.tagClassName}>{tool.tag}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* "Explore by Category" 部分 */}
      <div>
        <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">📚 Explore by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all" to="/categories#creative-ai">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">🎨 Creative AI</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Tools for image generation, art, and design.</p>
          </Link>
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all" to="/categories#ai-assistants">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">🤖 AI Assistants</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Boost productivity with intelligent assistants.</p>
          </Link>
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all" to="/categories#content-writing">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">✍️ Content & Writing</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">AI-powered writing aids and content generators.</p>
          </Link>
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all"to="/categories#llms">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">🧠 LLMs</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Explore foundational large language models.</p>
          </Link>
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all"to="/categories">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">📈 Marketing & SEO</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Optimize campaigns with AI marketing tools.</p>
          </Link>
          <Link className="block p-6 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all"to="/categories">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">💻 Code & Development</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Code assistants and development accelerators.</p>
          </Link>
          
          {/* 这里的 Link 修复保持不变 */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex justify-center pt-4"> 
                {/* 2. 把 'w-full sm:w-auto' 改成 'w-auto'，让按钮恢复它自己的宽度 */}
                <Link className="flex min-w-[84px] max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors w-auto" to="/categories">
                    <span className="truncate">Explore more by Category</span>
                </Link>
            </div>
        </div>
      </div>

      {/* "Stay Ahead with AI News" 部分 */}
      <div className="px-4 py-10">
        <div className="bg-gray-100 dark:bg-slate-900/40 rounded-xl p-8 md:p-12 text-center flex flex-col items-center gap-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Stay Ahead with AI News</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl">Get the latest trends, tool reviews, and industry insights delivered straight to you.</p>
          
          {/* 这里的 Link 修复保持不变 */}
          <Link className="flex min-w-[84px] max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors w-full sm:w-auto" to="/news">
            <span className="truncate">Explore AI News</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default HomePage;