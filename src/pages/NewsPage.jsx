// src/pages/NewsPage.jsx

// 步骤 1: 同样，我们为你的新闻卡片创建了“假数据”
const articlesData = [
  {
    id: 1,
    title: 'AI Model Achieves Breakthrough in Protein Folding',
    description: "DeepMind's AlphaFold 3 is set to accelerate biological research with unprecedented accuracy in predicting complex protein structures.",
    source: 'TechCrunch - 2 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFrt9z3EBiUxrUaT7wrWn4ZUROKFTdXNIKusanFXgfPhktOkPck9zPliagJnHojBAyl39oNL2r6kkEPWj78am4OJcWIciHR3zo4BfCUnT-En9wAkLaqEi7CyKgTo5v114yrBHW2lVqk2Rze6H7OCxUqgZWXuK6Xi6voMKJCT7FoTmXVfQOEJgePt2ZZcgi9e9PXdr1-vJL2DmwPkeFky8-xj-DtBG9UBqbbI9Qi0ZudDDDJ-85ugb95UtM6E1Xo8jCV5d0FWbCnEt3',
    alt: 'Abstract visualization of protein structures'
  },
  {
    id: 2,
    title: 'New Generative AI Can Create Photorealistic Human Faces',
    description: 'A new GAN-based model can generate highly realistic portraits, raising questions about deepfakes and digital identity.',
    source: 'Wired - 3 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoXK8--6TSScFrw6RaGchk5CZymhmUpPrquja7nm4On6sf8FptynwtsBxdOlms-BYKUzAXfgS7z5W2tJkjrZtZL55bhfGnkcNo1ARhDzIBIIe5ztKKVCJSId9pKZw17FxQEA8jTVxgGxu1X0BoP-aOgHrQ6TfiOsZDeS5_9JqjlBa337FIhcVNvnUqo88aRQ4Op9lRlqDhrX3h9JeRuhtGY9Ao5gQZw7RGoXs1yGxqGoDJu-61SgM69u-KpirxUwijtSOoSid4YTdJ',
    alt: 'Artistic representation of neural networks and human faces'
  },
  {
    id: 3,
    title: 'Ethical Concerns Rise as AI-Powered Surveillance Expands',
    description: 'A report highlights the growing use of facial recognition, sparking a global debate on privacy and bias.',
    source: 'The Guardian - 5 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEPrZLMl7XqKHH4neHh9LnbaAOpmbq4UgPbSP4cpAcCTXgONIK9BoGBpuctTDREnxkNjBJCjjrRvEZ7JY0Q-h3GRVKvZEvC6UwBCUvTN4xSVea6iitbI_ppyVRGNeAkBwj6a7JjgIliC6fEzB3gC_wXeXEAvGMxpD8xUsO4V9vYrvqJfhJlBEwRP2lrx4P_mH-Llbf60VJR4x0Km5Gl5XysKfEkiN5z9i5efPGJGbFBGIPi6CO0QAgsvdTIlHdsDCzPSzAaSOTXNmI',
    alt: 'Surveillance camera with digital overlay graphics'
  },
  {
    id: 4,
    title: 'Major Tech Firm Releases Open-Source AI Language Model',
    description: 'In a move to democratize AI, a company has made its powerful new language model available to researchers worldwide.',
    source: 'VentureBeat - 8 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMatUcErabGpZpON6jgUXnuRERhYAfVHWm5b9i8oIUb_GhDxLHbTrvzEh2O2Re-pDXoYdaxNO1vhjZGnwVbw7rcCGiPFdtnCauhT2FGP6UtqPtEBdhKhPsIAaJz2S4TjdpyYKwN7yijwTSHQ4jqz8UfLyUq41bcO2NIJrt-jzBI-u84rwTwtYqp3tyEZfdy6rxAVKhQdhFb7DOcGlsh3yEjwReP9WtbvSVOnH49twuX6qL9rt0lPHZqHFZk98OwuOdjcfJENENboyQ',
    alt: 'Code on a screen with an open source logo'
  },
  {
    id: 5,
    title: 'How AI is Revolutionizing Drug Discovery',
    description: 'Pharma companies are leveraging machine learning to shorten the time it takes to bring new medicines to market.',
    source: 'Nature - 11 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm5umFTTZ9iveWWRykupfdTrTGmuRvqlE5OveEabt5yHocM5Pg4zOrt2LbesdLYI9nR5usoaXBkBcdMIyYjNqNMYFKc461uIYyP7R8Z26SanF-Tr6ktL8TRUNqHXZmm2o44ri5s9yIXO_UQl5vniSXplM98kHvcIMq-bFw1maL_vXGMAFSZ_KTOGYt6WdE3HMK_gQq3nVKEUr4g8Eft2nMwUncgj8TaBAcPDQ3Ow8ql4WHBpFAuFft6ykwFp2GO-d03QrlwuqaE3CT',
    alt: 'Microscope and lab equipment with digital overlays'
  },
  {
    id: 6,
    title: 'The Future of Work: AI\'s Impact on the Job Market',
    description: 'Experts analyze the potential for job displacement and creation as AI automates tasks across various industries.',
    source: 'Forbes - 14 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmwUY6bUvhnmLgq3lm3SJVqNUd5p4R-s-tc4EU-ucqnt_UX0HFnjUFU2KYFsnUlQEggndb1DyDxKtJicylp5LmPqth4ZaEXy376Fv_1fnbl69ANpgy3_XNvjfR5fTLGww5cmLgd5rZAsON-9PQN9hvZLWG3_ABv3Jw4-Y8zetkF5G4iaZxvrU7-AXxCWdbTv3GC-7w0pjR7ityAbnaI6ihTD9BWptMJ873kIKuKSAIgFq694XS2FuIyAt4o3NQaecwgTSLTzvN9GQI',
    alt: 'Futuristic office with robots and humans working together'
  }
];


function NewsPage() {
  return (
    // React 组件的 return 只能返回一个*根元素*
    // 所以我们用 <></> (一个 "Fragment") 把你的3个主要部分包起来
    <>
      {/* 1. PageHeading Component */}
      <div className="flex flex-wrap justify-between gap-3 p-4 md:p-6 mt-6">
        <div className="flex min-w-72 flex-col gap-3">
          <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Latest AI News</p>
          <p className="text-gray-500 dark:text-[#909acb] text-base font-normal leading-normal">Stay updated on the latest developments in the world of Artificial Intelligence.</p>
        </div>
      </div>

      {/* 2. ImageGrid (Article Cards) Component */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-6">
        
        {/* 步骤 2: 我们在这里循环 "articlesData" 数组 */}
        {articlesData.map((article) => (
          <div key={article.id} className="flex flex-col gap-4 bg-white dark:bg-[#161a2c] rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-[#222949]">
            
            {/* 步骤 3: 修复 style 属性 */}
            <div 
              className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
              data-alt={article.alt} 
              style={{ backgroundImage: `url("${article.imageUrl}")` }}
            ></div>
            
            <div className="p-4 flex flex-col gap-2 flex-grow">
              <p className="text-gray-900 dark:text-white text-base font-bold leading-normal">{article.title}</p>
              <p className="text-gray-500 dark:text-[#909acb] text-sm font-normal leading-normal flex-grow">{article.description}</p>
              <p className="text-gray-400 dark:text-[#6b7281] text-xs font-normal leading-normal pt-2">{article.source}</p>
            </div>
            <div className="p-4 pt-0">
              <a className="text-primary text-sm font-semibold hover:underline" href="#">Read More →</a>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Pagination Component */}
      <div className="flex items-center justify-center p-4 mt-6">
        <a className="flex size-10 items-center justify-center text-gray-500 dark:text-white" href="#">
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </a>
        <a className="text-sm font-bold leading-normal tracking-[0.015em] flex size-10 items-center justify-center text-white rounded-full bg-primary" href="#">1</a>
        <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-gray-600 dark:text-white rounded-full hover:bg-gray-200 dark:hover:bg-[#222949]" href="#">2</a>
        <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-gray-600 dark:text-white rounded-full hover:bg-gray-200 dark:hover:bg-[#222949]" href="#">3</a>
        <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-gray-600 dark:text-white rounded-full">...</span>
        <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-gray-600 dark:text-white rounded-full hover:bg-gray-200 dark:hover:bg-[#222949]" href="#">10</a>
        <a className="flex size-10 items-center justify-center text-gray-500 dark:text-white" href="#">
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </a>
      </div>
    </>
  );
}

export default NewsPage;