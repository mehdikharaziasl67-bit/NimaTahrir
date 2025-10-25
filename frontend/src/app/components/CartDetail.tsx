"use client";

import useAuth from "@/app/hooks/auth/useAuth";
import { useCart } from "@/app/hooks/cart/useCart";
import { useState, useEffect } from "react";
import { useCartStore } from "./Context/CartContext";
import { motion } from "framer-motion";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Wallet, 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Package, 
  Truck, 
  Shield, 
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Cart, ProductItem } from "@/app/hooks/cart/useCart";

const toPersianDigits = (input: number | string): string => {
  const persianDigits = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
  return input.toString().replace(/\d/g, (d) => persianDigits[parseInt(d)]);
};

export default function CartDetail() {
  const { loading, updateCartItemQuantity, removeCartItem } = useCart();
  const { carts, updateQuantityLocal, removeItemLocal, totalPrice } = useCartStore();
  const { auth } = useAuth();
  const [updating, setUpdating] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"online" | "card">("online");
  const [orderNote, setOrderNote] = useState<string>("");
  const [showCardDetails, setShowCardDetails] = useState(false);
  
  // State for user info
  const [userInfo, setUserInfo] = useState({
    fullName: auth.user?.full_name || "",
    email: auth.user?.email || "",
    phone: auth.user?.phone || "",
    address: auth.user?.address || "",
    postalCode: auth.user?.postal_code || ""
  });

  useEffect(() => {
    if (auth.user) {
      setUserInfo({
        fullName: auth.user.full_name || "",
        email: auth.user.email || "",
        phone: auth.user.phone || "",
        address: auth.user.address || "",
        postalCode: auth.user.postal_code || ""
      });
    }
  }, [auth.user]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );
  
  if (!carts || carts.length === 0) 
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ShoppingCart className="w-16 h-16 text-gray-300 mb-4 mx-auto" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2 text-center">سبد خرید شما خالی است</h2>
          <p className="text-gray-500 mb-6 text-center">به نظر می‌رسد هنوز هیچ محصولی به سبد خرید خود اضافه نکرده‌اید.</p>
          <a 
            href="/" 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl block text-center w-full max-w-xs mx-auto"
          >
            ادامه خرید
          </a>
        </motion.div>
      </div>
    );

  // Calculate total items
  const totalItems = carts.reduce((total, cart) => 
    total + cart.products.reduce((cartTotal, item) => cartTotal + item.quantity, 0), 0
  );

  // Calculate cart total for each individual cart
  const calculateCartTotal = (products: ProductItem[]) => {
    return products.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  // Handle payment submission
  const handlePayment = () => {
    if (paymentMethod === "card") {
      setShowCardDetails(true);
    } else {
      // Online payment logic would go here
      alert("انتقال به درگاه پرداخت آنلاین...");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* SEO Header */}
      <div className="mb-8">
        <motion.h1 
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          سبد خرید شما
        </motion.h1>
        <motion.p 
          className="text-gray-600"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {toPersianDigits(totalItems)} محصول در سبد خرید شما وجود دارد
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items Section */}
        <div className="lg:col-span-2 space-y-6">
          {carts.map((cart: Cart) => (
            <motion.div
              key={cart.cart_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-indigo-500" />
                  سبد خرید {auth.user?.full_name}
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">محصول</th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-gray-700">قیمت</th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-gray-700">تعداد</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">جمع</th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-gray-700">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cart.products.map((item: ProductItem) => (
                      <motion.tr
                        key={item.cart_item_id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="hover:bg-gray-50/50"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-16 h-16 object-cover rounded-xl shadow-sm border border-gray-200"
                                />
                              ) : (
                                <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center">
                                  <span className="text-gray-500 text-xs">بدون تصویر</span>
                                </div>
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{item.title}</h3>
                              <p className="text-sm text-gray-500 mt-1">
                                {item.slug ? `کد: ${item.slug}` : "بدون کد"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="text-center px-4 py-4 text-gray-700">
                          <span className="font-medium">
                            {toPersianDigits(item.price.toLocaleString())} تومان
                          </span>
                        </td>
                        <td className="text-center px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  setUpdating(item.cart_item_id);
                                  const newQuantity = item.quantity - 1;
                                  updateCartItemQuantity(item.cart_item_id, newQuantity);
                                  updateQuantityLocal(item.cart_item_id, newQuantity);
                                  setUpdating(null);
                                }
                              }}
                              disabled={updating === item.cart_item_id}
                              className="p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 transition-colors"
                              aria-label="کاهش تعداد"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-medium text-gray-900">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              onClick={() => {
                                setUpdating(item.cart_item_id);
                                const newQuantity = item.quantity + 1;
                                updateCartItemQuantity(item.cart_item_id, newQuantity);
                                updateQuantityLocal(item.cart_item_id, newQuantity);
                                setUpdating(null);
                              }}
                              disabled={updating === item.cart_item_id}
                              className="p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 transition-colors"
                              aria-label="افزایش تعداد"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="text-left px-6 py-4">
                          <span className="font-bold text-indigo-600">
                            {toPersianDigits((item.price * item.quantity).toLocaleString())} تومان
                          </span>
                        </td>
                        <td className="text-center px-4 py-4">
                          <button
                            onClick={() => {
                              setUpdating(item.cart_item_id);
                              removeCartItem(item.cart_item_id);
                              removeItemLocal(item.cart_item_id);
                              setUpdating(null);
                            }}
                            disabled={updating === item.cart_item_id}
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-50 transition-colors"
                            aria-label="حذف محصول"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan={3} className="text-right px-6 py-4 font-semibold text-gray-700">
                        مجموع این سبد:
                      </td>
                      <td className="text-left px-6 py-4">
                        <span className="font-bold text-xl text-indigo-600">
                          {toPersianDigits(calculateCartTotal(cart.products).toLocaleString())} تومان
                        </span>
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary & User Info Section */}
        <div className="space-y-6">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              خلاصه سفارش
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">تعداد محصولات:</span>
                <span className="font-medium">{toPersianDigits(totalItems)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">مجموع سفارش:</span>
                <span className="font-medium">{toPersianDigits(totalPrice.toLocaleString())} تومان</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">هزینه ارسال:</span>
                <span className="font-medium text-green-600">رایگان</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-gray-900">مجموع قابل پرداخت:</span>
                  <span className="text-xl font-bold text-indigo-600">
                    {toPersianDigits(totalPrice.toLocaleString())} تومان
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">روش پرداخت</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("online")}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                    paymentMethod === "online"
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-indigo-500" />
                  <span className="font-medium text-gray-800">پرداخت آنلاین</span>
                  <span className="text-xs text-gray-500">درگاه امن</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                    paymentMethod === "card"
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Wallet className="w-6 h-6 text-indigo-500" />
                  <span className="font-medium text-gray-800">کارت به کارت</span>
                  <span className="text-xs text-gray-500">شماره حساب</span>
                </button>
              </div>
            </div>

            {/* Card Details (Only shown for card-to-card payment) */}
            {showCardDetails && paymentMethod === "card" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mb-6 p-4 bg-amber-50 rounded-xl border border-amber-200"
              >
                <div className="flex items-start gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-amber-800">اطلاعات پرداخت کارت به کارت</h4>
                    <p className="text-sm text-amber-700 mt-1">
                      لطفاً مبلغ {toPersianDigits(totalPrice.toLocaleString())} تومان را به شماره کارت زیر واریز کنید:
                    </p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-amber-200">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-lg">6037-9918-4567-8912</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText("6037991845678912")}
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                    >
                      کپی
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">بانک ملی ایران - نیما شاپ</p>
                </div>
                <p className="text-xs text-amber-700 mt-3">
                  پس از واریز، لطفاً کد پیگیری را در قسمت یادداشت سفارش وارد کنید.
                </p>
              </motion.div>
            )}

            {/* Order Note */}
            <div className="mb-6">
              <label htmlFor="orderNote" className="block text-sm font-medium text-gray-700 mb-2">
                یادداشت سفارش (اختیاری)
              </label>
              <textarea
                id="orderNote"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="هر یادداشتی درباره سفارش خود دارید وارد کنید..."
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 resize-none"
                rows={3}
              />
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              {paymentMethod === "online" ? (
                <>
                  <CreditCard className="w-5 h-5" />
                  پرداخت آنلاین
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  ثبت سفارش و پرداخت
                </>
              )}
            </button>
          </motion.div>

          {/* User Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-500" />
              اطلاعات شما
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">نام و نام خانوادگی</p>
                  <p className="font-medium text-gray-900">{userInfo.fullName}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">شماره موبایل</p>
                  <p className="font-medium text-gray-900">{userInfo.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">ایمیل</p>
                  <p className="font-medium text-gray-900">{userInfo.email || "ثبت نشده"}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">آدرس</p>
                  <p className="font-medium text-gray-900">{userInfo.address || "ثبت نشده"}</p>
                </div>
              </div>
              
              {userInfo.postalCode && (
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 text-gray-400 mt-1 flex items-center justify-center">
                    <span className="text-xs font-bold">#</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">کد پستی</p>
                    <p className="font-medium text-gray-900">{userInfo.postalCode}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <a 
                href="/profile" 
                className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1 transition-colors"
              >
                ویرایش اطلاعات
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100"
          >
            <h3 className="font-bold text-gray-800 mb-4">خدمات ویژه ما</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Truck className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">ارسال رایگان</h4>
                  <p className="text-sm text-gray-600">برای خریدهای بالای ۵۰۰ هزار تومان</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Package className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">ضمانت بازگشت</h4>
                  <p className="text-sm text-gray-600">تا ۷ روز مهلت بازگشت کالا</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Shield className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">پرداخت امن</h4>
                  <p className="text-sm text-gray-600">درگاه پرداخت مطمئن و ایمن</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}