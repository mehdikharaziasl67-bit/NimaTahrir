'use client';

import SEO from "@/app/components/SEO";
import { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Send } from 'lucide-react';
import { MotionDiv } from "@/app/components/motion-wrapper";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [category, setCategory] = useState('general');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log({ rating, feedback, category });
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setRating(0);
      setFeedback('');
      setCategory('general');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <SEO 
        title="نظرات و پیشنهادات - نیما تحریر"
        description="نظرات، پیشنهادات و انتقادات خود را با ما در میان بگذارید. بهبود تجربه شما هدف ماست."
        keywords="نظرات, پیشنهادات, انتقادات, لوازم التحریر, نیما تحریر"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold text-gray-900 mb-4">نظرات و پیشنهادات</h1>
              <p className="text-xl text-gray-600">
                نظرات، پیشنهادات و انتقادات خود را با ما در میان بگذارید. 
                بهبود تجربه شما هدف ماست.
              </p>
            </MotionDiv>
          </div>

          {/* Feedback Form */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-12"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ThumbsUp className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">از ارسال نظر شما سپاسگزاریم!</h2>
                <p className="text-gray-600">
                  نظر شما برای ما بسیار ارزشمند است و به بهبود خدمات ما کمک می‌کند.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">نظر خود را با ما به اشتراک بگذارید</h2>
                <form onSubmit={handleSubmit}>
                  {/* Rating */}
                  <div className="mb-8">
                    <label className="block text-lg font-medium text-gray-900 mb-4">
                      امتیاز شما (اجباری)
                    </label>
                    <div className="flex justify-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1"
                        >
                          <Star
                            className={`w-12 h-12 ${
                              star <= (hoverRating || rating)
                                ? 'text-amber-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="text-center mt-2 text-gray-600">
                      {rating === 1 && 'خیلی ضعیف'}
                      {rating === 2 && 'ضعیف'}
                      {rating === 3 && 'متوسط'}
                      {rating === 4 && 'خوب'}
                      {rating === 5 && 'عالی'}
                    </div>
                  </div>

                  {/* Category */}
                  <div className="mb-8">
                    <label className="block text-lg font-medium text-gray-900 mb-4">
                      دسته‌بندی نظر (اختیاری)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { value: 'general', label: 'عمومی', icon: <MessageSquare className="w-5 h-5" /> },
                        { value: 'product', label: 'محصولات', icon: <Star className="w-5 h-5" /> },
                        { value: 'service', label: 'خدمات', icon: <ThumbsUp className="w-5 h-5" /> },
                        { value: 'website', label: 'سایت', icon: <ThumbsDown className="w-5 h-5" /> }
                      ].map((cat) => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => setCategory(cat.value)}
                          className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-colors ${
                            category === cat.value
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {cat.icon}
                          <span className="mt-2">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Feedback Text */}
                  <div className="mb-8">
                    <label htmlFor="feedback" className="block text-lg font-medium text-gray-900 mb-4">
                      نظر شما (اجباری)
                    </label>
                    <textarea
                      id="feedback"
                      rows={6}
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="نظر، پیشنهاد یا انتقاد خود را با جزئیات بیشتر بنویسید..."
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={rating === 0 || feedback.trim() === ''}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5 ml-2" />
                      ارسال نظر
                    </button>
                  </div>
                </form>
              </>
            )}
          </MotionDiv>

          {/* Testimonials */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">نظرات کاربران</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: "زهرا محمدی",
                  rating: 5,
                  comment: "تنوع محصولات بسیار خوب است و کیفیت لوازم التحریر عالیه. ارسال سریع و بسته‌بندی مناسب.",
                  date: "۱۴۰۴/۰۶/۱۰"
                },
                {
                  name: "احمد رضایی",
                  rating: 4,
                  comment: "تجربه خرید بسیار خوبی داشتم. تنها نکته‌ای که می‌تونم بگم اینه که گاهی تماس با پشتیبانی کمی طول می‌کشه.",
                  date: "۱۴۰۴/۰۶/۰۵"
                }
              ].map((testimonial, index) => (
                <div key={index} className="border border-gray-200 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? 'text-amber-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="mr-auto text-gray-500 text-sm">{testimonial.date}</span>
                  </div>
                  <p className="text-gray-700 mb-4">{testimonial.comment}</p>
                  <p className="font-medium text-gray-900">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>
      </div>
    </>
  );
}