'use client';

import { MotionDiv } from "@/app/components/motion-wrapper";
import useBlogPosts from "@/app/hooks/useBlogPosts";
import SEO from "@/app/components/SEO";

export default function Blog() {
  const { posts, loading, error } = useBlogPosts();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">در حال بارگذاری مقالات...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-2xl mb-4">⚠️</div>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="مقالات و نکات آموزشی - نیما شاپ"
        description="بهترین راهنمایی‌ها برای انتخاب لوازم التحریر و بهبود یادگیری"
        keywords="مقاله لوازم التحریر, راهنمای خرید, ترفندهای آموزشی, معرفی برندها"
      />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            مقالات و نکات آموزشی
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl">
            بهترین راهنمایی‌ها برای انتخاب لوازم التحریر و بهبود یادگیری
          </p>
        </div>
      </div>

      {/* Featured Article */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            <div className="flex flex-col justify-center">
              <span className="bg-white text-indigo-600 px-3 py-1 rounded-full text-sm font-medium w-fit mb-4">
                مقاله ویژه
              </span>
              <h2 className="text-3xl font-bold text-white mb-4">راهنمای جامع خرید لوازم التحریر برای مدرسه جدید</h2>
              <p className="text-indigo-100 mb-6">
                با این راهنمای کامل می‌توانید بهترین لوازم التحریر را برای شروع سال تحصیلی جدید انتخاب کنید.
              </p>
              <button className="bg-white text-indigo-600 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300 w-fit">
                مطالعه مقاله
              </button>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-white/20 rounded-2xl p-4 w-full h-64 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
                  alt="راهنمای خرید لوازم التحریر" 
                  className="rounded-xl w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">آخرین مقالات</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <MotionDiv
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -10 }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span>{post.created_at}</span>
                  <span className="mx-2">•</span>
                  <span>{post.read_time}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <button className="text-indigo-600 font-medium flex items-center gap-1 hover:text-indigo-800">
                  ادامه مطلب
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            دسته‌بندی مقالات
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: "راهنمای خرید", count: 12, icon: "🛒" },
              { name: "معرفی برندها", count: 8, icon: "🏆" },
              { name: "ترفندهای آموزشی", count: 15, icon: "💡" },
              { name: "مقایسه محصولات", count: 6, icon: "⚖️" }
            ].map((category, index) => (
              <MotionDiv
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl mb-3">{category.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600">{category.count} مقاله</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
      
      {/* Newsletter Subscription */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">عضویت در خبرنامه</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            با عضویت در خبرنامه ما از آخرین مقالات، تخفیف‌ها و نکات آموزشی باخبر شوید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="آدرس ایمیل خود را وارد کنید" 
              className="flex-grow px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-full hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 whitespace-nowrap">
              عضویت در خبرنامه
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}