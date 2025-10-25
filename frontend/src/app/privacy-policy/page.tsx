'use client';

import SEO from "@/app/components/SEO";
import { MotionDiv } from "@/app/components/motion-wrapper";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO 
        title="سیاست حفظ حریم خصوصی - نیما تحریر"
        description="اطلاع از نحوه جمع‌آوری، استفاده و محافظت از اطلاعات شخصی شما در نیما تحریر."
        keywords="حریم خصوصی, سیاست حریم خصوصی, لوازم التحریر, نیما تحریر"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">سیاست حفظ حریم خصوصی</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-6">
                نیما تحریر متعهد به حفاظت از حریم خصوصی کاربران خود است. 
                این سیاست حفظ حریم خصوصی توضیح می‌دهد که چگونه اطلاعات شخصی شما جمع‌آوری، 
                استفاده و محافظت می‌شود.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">اطلاعاتی که جمع‌آوری می‌کنیم</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-700 mb-6">
                <li>اطلاعات شخصی: نام، آدرس ایمیل، شماره تلفن</li>
                <li>اطلاعات حساب: نام کاربری، رمز عبور</li>
                <li>اطلاعات سفارش: جزئیات خرید و آدرس تحویل</li>
                <li>اطلاعات فنی: IP، نوع مرورگر، صفحات بازدید شده</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">چگونه از اطلاعات شما استفاده می‌کنیم</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-700 mb-6">
                <li>پردازش سفارشات و تحویل محصولات</li>
                <li>ارائه خدمات پس از فروش</li>
                <li>ارسال اطلاعیه‌ها و پیشنهادات ویژه</li>
                <li>بهبود تجربه کاربری سایت</li>
                <li>پاسخ به درخواست‌های پشتیبانی</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">حفاظت از اطلاعات</h2>
              <p className="text-gray-700 mb-6">
                ما از تدابیر امنیتی مناسب برای محافظت از اطلاعات شخصی شما استفاده می‌کنیم. 
                تمام اطلاعات حساس به صورت رمزگذاری شده ذخیره می‌شوند و دسترسی به آنها محدود است.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">کوکی‌ها</h2>
              <p className="text-gray-700 mb-6">
                ما از کوکی‌ها برای بهبود عملکرد سایت و تجربه کاربری استفاده می‌کنیم. 
                کاربران می‌توانند تنظیمات مرورگر خود را برای رد کوکی‌ها تغییر دهند.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">اشتراک‌گذاری اطلاعات</h2>
              <p className="text-gray-700 mb-6">
                ما اطلاعات شخصی شما را با اشخاص ثالث به اشتراک نمی‌گذاریم، 
                مگر آنکه برای ارائه خدمات مورد نیاز (مانند شرکت‌های پستی) ضروری باشد.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">حقوق شما</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-700 mb-6">
                <li>دسترسی به اطلاعات شخصی خود</li>
                <li>اصلاح اطلاعات نادرست</li>
                <li>حذف اطلاعات شخصی</li>
                <li>محدود کردن پردازش اطلاعات</li>
                <li>اعتراض به پردازش اطلاعات</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">تماس با ما</h2>
              <p className="text-gray-700 mb-6">
                اگر سوالی درباره این سیاست حفظ حریم خصوصی دارید، 
                می‌توانید با ما از طریق ایمیل info@nimashop.com یا تلفن ۰۲۱-۱۲۳۴۵۶۷۸ تماس بگیرید.
              </p>

              <p className="text-gray-600 text-sm mt-8">
                آخرین به‌روزرسانی: ۱۴۰۴/۰۶/۱۵
              </p>
            </div>
          </MotionDiv>
        </div>
      </div>
    </>
  );
}