
const trendingTools = [
  { 
    id: 1, // React 循环需要一个唯一的 'key'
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


// src/App.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 1. 导入你的布局和页面
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import CategoryPage from './pages/CategoryPage';

// 2. 定义你的路由
const router = createBrowserRouter([
  {
    path: '/',          // 所有的页面都使用...
    element: <Layout />, // ...这个 <Layout> 组件 (Header + Footer)
    
    // 嵌套在 Layout 里的子页面 (会显示在 <Outlet /> 的位置)
    children: [
      {
        path: '/',            // 当 URL 是 "/" (主页)
        element: <HomePage />, // ...就在 Outlet 里显示 HomePage
      },
      {
        path: '/news',        // 当 URL 是 "/news"
        element: <NewsPage />, // ...就在 Outlet 里显示 NewsPage
      },
      {
        path: '/categories',  // 当 URL 是 "/categories"
        element: <CategoryPage />, // ...就在 Outlet 里显示 CategoryPage
      },
    ]
  }
]);

// 3. 把你的 App 组件变成路由的“提供者”
function App() {
  return <RouterProvider router={router} />;
}

export default App;