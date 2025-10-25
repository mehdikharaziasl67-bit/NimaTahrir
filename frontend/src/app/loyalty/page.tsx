'use client';

import SEO from "@/app/components/SEO";
import { Gift, Star, Trophy, Wallet, Calendar, CheckCircle } from 'lucide-react';
import { MotionDiv } from "@/app/components/motion-wrapper";

export default function LoyaltyProgram() {
  const loyaltyTiers = [
    {
      name: "برنزی",
      minPoints: 0,
      benefits: [
        "۵٪ تخفیف در خریدهای بعدی",
        "ارسال رایگان بالای ۱ میلیون تومان",
        "تولد هدیه ۱۰۰ هزار تومانی"
      ],
      color: "from-amber-700 to-amber-900"
    },
    {
      name: "نقره‌ای",
      minPoints: 500,
      benefits: [
        "۱۰٪ تخفیف در خریدهای بعدی",
        "ارسال رایگان بالای ۵۰۰ هزار تومان",
        "تولد هدیه ۲۰۰ هزار تومانی",
        "دسترسی به فروش‌های ویژه ۲۴ ساعته"
      ],
      color: "from-gray-400 to-gray-600"
    },
    {
      name: "طلایی",
      minPoints: 1500,
      benefits: [
        "۱۵٪ تخفیف در خریدهای بعدی",
        "ارسال رایگان نامحدود",
        "تولد هدیه ۵۰۰ هزار تومانی",
        "دسترسی به فروش‌های ویژه ۲۴ ساعته",
        "مشاوره رایگان با کارشناسان"
      ],
      color: "from-yellow-400 to-yellow-600"
    },
    {
      name: "الماس",
      minPoints: 3000,
      benefits: [
        "۲۰٪ تخفیف در خریدهای بعدی",
        "ارسال رایگان نامحدود",
        "تولد هدیه ۱ میلیون تومانی",
        "دسترسی به فروش‌های ویژه ۲۴ ساعته",
        "مشاوره رایگان با کارشناسان",
        "دعوت از ۳ دوست در سال جدید"
      ],
      color: "from-blue-400 to-blue-600"
    }
  ];

  const earningWays = [
    {
      title: "خرید محصول",
      description: "به ازای هر ۱۰ هزار تومان خرید، ۱ امتیاز دریافت کنید",
      icon: <Wallet className="w-6 h-6" />
    },
    {
      title: "ثبت نظر",
      description: "برای هر نظر ثبت شده ۱۰ امتیاز دریافت کنید",
      icon: <Star className="w-6 h-6" />
    },
    {
      title: "معرفی دوستان",
      description: "برای هر دوست معرفی شده ۵۰ امتیاز دریافت کنید",
      icon: <Gift className="w-6 h-6" />
    },
    {
      title: "شرکت در نظرسنجی",
      description: "برای هر نظرسنجی تکمیل شده ۵ امتیاز دریافت کنید",
      icon: <CheckCircle className="w-6 h-6" />
    }
  ];

  return (
    <>
      <SEO 
        title="برنامه وفاداری نیما تحریر - کلاب نیما"
        description="عضو کلاب نیما شوید و از مزایای ویژه برنامه وفاداری ما بهره‌مند شوید. امتیاز کسب کنید و از تخفیف‌های ویژه استفاده کنید."
        keywords="برنامه وفاداری, کلاب نیما, امتیاز, تخفیف, لوازم التحریر"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                کلاب نیما
                <span className="block text-2xl md:text-3xl font-normal text-indigo-600 mt-2">
                  برنامه وفاداری نیما تحریر
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                با هر خرید، امتیاز کسب کنید و از مزایای ویژه ما بهره‌مند شوید. 
                هر چه بیشتر خرید کنید، مزایای بیشتری دریافت می‌کنید!
              </p>
            </MotionDiv>
          </div>

          {/* How to Earn Points */}
          <div className="mb-16">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">چگونه امتیاز کسب کنیم؟</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {earningWays.map((way, index) => (
                  <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
                    <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      {way.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{way.title}</h3>
                    <p className="text-gray-600">{way.description}</p>
                  </div>
                ))}
              </div>
            </MotionDiv>
          </div>

          {/* Loyalty Tiers */}
          <div className="mb-16">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">سطوح کلاب نیما</h2>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {loyaltyTiers.map((tier, index) => (
                  <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow">
                    <div className={`bg-gradient-to-r ${tier.color} p-6 text-white text-center`}>
                      <Trophy className="w-12 h-12 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold">{tier.name}</h3>
                      <p className="text-indigo-100">حداقل {tier.minPoints} امتیاز</p>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        {tier.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-500 ml-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </MotionDiv>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">مزایای عضویت</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Gift className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">تخفیف‌های ویژه</h3>
                  <p className="text-gray-600">دسترسی به تخفیف‌های انحصاری برای اعضای کلاب نیما</p>
                </div>
                <div className="text-center">
                  <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">رویدادهای ویژه</h3>
                  <p className="text-gray-600">دعوت به فروش‌های ویژه و رویدادهای انحصاری</p>
                </div>
                <div className="text-center">
                  <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">اولویت در خدمات</h3>
                  <p className="text-gray-600">دریافت اولویت در پشتیبانی و خدمات پس از فروش</p>
                </div>
              </div>
            </MotionDiv>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-xl p-12 text-white"
            >
              <h2 className="text-3xl font-bold mb-4">آماده‌اید عضو کلاب نیما شوید؟</h2>
              <p className="text-xl mb-8 text-indigo-100">اولین خرید شما اولین قدم به سوی مزایای ویژه است</p>
              <button className="bg-white text-indigo-600 font-bold py-4 px-8 rounded-2xl hover:bg-gray-100 transition-colors text-lg">
                شروع خرید
              </button>
            </MotionDiv>
          </div>
        </div>
      </div>
    </>
  );
}