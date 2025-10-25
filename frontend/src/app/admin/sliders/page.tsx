/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import { useState, useEffect } from "react";
import { useAdminApi } from "@/app/hooks/admin/useAdminApi";
import { useRouter } from "next/navigation";
import { Plus, Edit, Trash2, Image as ImageIcon, Upload } from "lucide-react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

interface SliderBanner {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
  cta_text?: string;
  badge?: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export default function SlidersManagement() {
  const { adminApi } = useAdminApi();
  const router = useRouter();
  const MySwal = withReactContent(Swal);
  const [sliders, setSliders] = useState<SliderBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch sliders
  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      setLoading(true);
      // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
      const response = await adminApi.get<SliderBanner[]>("/sliders");
      setSliders(response.data);
    } catch (err: any) {
      console.error("Error fetching sliders:", err);
      setError("خطا در دریافت لیست اسلایدرها");
      MySwal.fire({
        title: "خطا!",
        text: "دریافت لیست اسلایدرها با خطا مواجه شد.",
        icon: "error",
        confirmButtonText: "تلاش مجدد",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteSlider = async (id: number) => {
    const result = await MySwal.fire({
      title: "آیا مطمئن هستید؟",
      text: "این اسلایدر به طور کامل حذف خواهد شد!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "بله، حذف شود!",
      cancelButtonText: "لغو",
    });

    if (result.isConfirmed) {
      try {
        // Note: adminApi already includes /api/admin in the baseURL, so we don't need /admin prefix
        await adminApi.delete(`/sliders/${id}`);
        MySwal.fire({
          title: "حذف شد!",
          text: "اسلایدر با موفقیت حذف شد.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        fetchSliders(); // Refresh the list
      } catch (err: any) {
        console.error("Error deleting slider:", err);
        MySwal.fire({
          title: "خطا!",
          text: "حذف اسلایدر با خطا مواجه شد.",
          icon: "error",
          confirmButtonText: "تلاش مجدد",
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">مدیریت اسلایدرهای تبلیغاتی</h1>
        <button
          onClick={() => router.push("/admin/sliders/add")}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Plus size={20} />
          افزودن اسلایدر جدید
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sliders.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">هیچ اسلایدری یافت نشد</h3>
            <p className="text-gray-500 mb-4">برای شروع اسلایدر تبلیغاتی جدیدی ایجاد کنید.</p>
            <button
              onClick={() => router.push("/admin/sliders/add")}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              افزودن اسلایدر اول
            </button>
          </div>
        ) : (
          sliders.map((slider) => (
            <div
              key={slider.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                {slider.image ? (
                  <img
                    src={slider.image}
                    alt={slider.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                {slider.badge && (
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {slider.badge}
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="text-white font-bold text-lg">{slider.title}</h3>
                  <p className="text-gray-200 text-sm mt-1">{slider.subtitle}</p>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-center mt-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/admin/sliders/${slider.id}/edit`)}
                      className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Edit size={16} />
                      ویرایش
                    </button>
                    <button
                      onClick={() => deleteSlider(slider.id)}
                      className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Trash2 size={16} />
                      حذف
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">ترتیب: {slider.order}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
