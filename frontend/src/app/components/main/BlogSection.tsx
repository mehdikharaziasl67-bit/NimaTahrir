"use client";

import Link from "next/link";
import { MotionDiv } from "@/app/components/motion-wrapper";

const BlogSection = () => {
  const articles = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "راهنمای خرید بهترین دفتر",
      description: "چه دفتری برای چه مقطعی تحصیلی مناسب‌تر است؟"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1595028971933-ef39ff324c3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "۵ خودکار برتر سال ۲۰۲۵",
      description: "معرفی بهترین برندها برای دانش‌آموزان و دانشجویان"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      title: "ترفندهای استفاده از ماژیک هایلایتر",
      description: "چطور نکات مهم درس را بهتر یاد بگیریم"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📝 مقالات و نکات آموزشی</h2>
        <Link href="/blog" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
          مشاهده همه
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <MotionDiv 
            key={article.id}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            whileHover={{ y: -5 }}
          >
            <div className="h-40 rounded-xl overflow-hidden mb-4">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">{article.title}</h3>
            <p className="text-gray-600 mb-4">{article.description}</p>
            <button className="text-purple-600 font-medium flex items-center gap-1">
              ادامه مطلب
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;