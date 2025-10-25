'use client';

import { useState } from 'react';
import { Mail, CheckCircle, Bell } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, you would send this to your backend
    console.log('Subscribing email:', email);
    
    setLoading(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-white/20 p-3 rounded-full">
            <Mail className="w-8 h-8" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold mb-2">عضو خبرنامه نیما تحریر شوید</h2>
        <p className="text-indigo-100 mb-6">
          اولین نفر باشید که از تخفیف‌ها و محصولات جدید ما مطلع می‌شوید
        </p>
        
        {submitted ? (
          <div className="bg-white/20 rounded-2xl p-6">
            <div className="flex flex-col items-center">
              <CheckCircle className="w-12 h-12 text-green-300 mb-4" />
              <h3 className="text-xl font-bold mb-2">ثبت نام موفق!</h3>
              <p className="text-indigo-100">
                از عضویت شما در خبرنامه نیما تحریر سپاسگزاریم.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-grow">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="آدرس ایمیل خود را وارد کنید"
                className="w-full px-4 py-3 rounded-2xl text-gray-800 focus:ring-2 focus:ring-white focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-2xl transition duration-300 flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Bell className="w-5 h-5 ml-2" />
                  عضویت
                </>
              )}
            </button>
          </form>
        )}
        
        <p className="text-indigo-200 text-sm mt-4">
          ارسال اسپم وجود ندارد. می‌توانید در هر زمان اشتراک خود را لغو کنید.
        </p>
      </div>
    </div>
  );
}