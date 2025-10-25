"use client";

const SpecialDiscountBanner = () => {
  return (
    <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-6 md:p-8 text-center text-white shadow-xl">
      <h2 className="text-xl md:text-2xl font-bold mb-3">🎉 تخفیف‌های ویژه بازگشایی مدارس</h2>
      <p className="text-base md:text-lg mb-5">تا ۳۰٪ تخفیف روی ست کامل لوازم‌التحریر دانش‌آموزی</p>
      <button className="bg-white text-orange-500 font-bold py-2 md:py-3 px-6 md:px-8 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg">
        همین حالا خرید کن
      </button>
    </div>
  );
};

export default SpecialDiscountBanner;