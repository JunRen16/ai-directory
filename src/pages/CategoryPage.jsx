// src/pages/CategoryPage.jsx

// 步骤 1: 我们从你的 HTML 中提取了所有数据，并创建了这个“假数据”数组
const categoriesData = [
  {
    id: 'creative-ai',
    title: '🎨 Creative AI',
    tools: [
      { name: 'Midjourney', description: 'Advanced image generation from text prompts.', tag: '💰 Premium', tagClass: 'text-[#F59E0B]' },
      { name: 'Canva AI', description: 'Suite of AI-powered design and content tools.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'RunwayML', description: 'AI magic tools for video and content creation.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'Artbreeder', description: 'Create unique images by mixing existing ones.', tag: '🆓 Free', tagClass: 'text-[#3B82F6]' },
    ]
  },
  {
    id: 'content-writing',
    title: '✍️ Content & Writing',
    tools: [
      { name: 'Jasper', description: 'AI copywriter for marketing, blogs, and more.', tag: '💰 Premium', tagClass: 'text-[#F59E0B]' },
      { name: 'Grammarly', description: 'AI-powered writing assistant for clear communication.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'Copy.ai', description: 'Automated creativity tools for writing content.', tag: '🆕 New', tagClass: 'text-[#EC4899]' },
    ]
  },
  {
    id: 'ai-assistants',
    title: '🤖 AI Assistants',
    tools: [
      { name: 'Notion AI', description: 'AI features integrated into the Notion workspace.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'Siri', description: "Apple's personal assistant for iOS and macOS.", tag: '🆓 Free', tagClass: 'text-[#3B82F6]' },
    ]
  },
  {
    id: 'llms',
    title: '🧠 LLMs',
    tools: [
      { name: 'ChatGPT', description: 'Conversational AI model by OpenAI.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'Google Gemini', description: 'A multimodal AI model from Google.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
      { name: 'Claude', description: 'Next-generation AI assistant by Anthropic.', tag: '🔄 Freemium', tagClass: 'text-[#10B981]' },
    ]
  }
];


function CategoryPage() {
  return (
    // 这是你 categories.html 里的 <main> 内容
    <main className="flex flex-col gap-10 md:gap-16 py-10 px-4">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">AI Tool Categories</h1>
        <h2 className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal sm:text-lg">Browse our comprehensive list of AI tools, organized by category.</h2>
      </div>

      <div className="flex flex-col gap-12">
        
        {/*
          步骤 2: 我们在这里循环 "categoriesData" 数组
          为数组中的每一项创建一个 <section>
        */}
        {categoriesData.map((category) => (
          <section key={category.id} id={category.id}>
            <h3 className="text-gray-900 dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] pb-4 border-b border-gray-200 dark:border-gray-800 mb-6">{category.title}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/*
                步骤 3: 在每个 <section> 内部，我们再循环它自己的 "tools" 数组
              */}
              {category.tools.map((tool) => (
                <div key={tool.name} className="p-5 bg-white dark:bg-slate-900/40 rounded-xl border border-gray-200 dark:border-gray-800">
                  <a className="text-lg font-bold text-gray-800 dark:text-white hover:text-primary dark:hover:text-primary" href="#" target="_blank">{tool.name}</a>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {tool.description} <span className={`font-semibold ${tool.tagClass}`}>{tool.tag}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

      </div>
    </main>
  );
}

export default CategoryPage;