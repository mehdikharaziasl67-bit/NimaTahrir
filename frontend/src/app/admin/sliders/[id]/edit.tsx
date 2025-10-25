"use client";

import { useState, useRef, useEffect } from "react";
import { useAdminApi } from "@/app/hooks/admin/useAdminApi";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Upload, Image as ImageIcon, Trash2 } from "lucide-react";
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
}

export default function EditSlider() {
  const { adminApi } = useAdminApi();
  const router = useRouter();
  const { id } = useParams();
  const MySwal = withReactContent(Swal);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<SliderBanner>({
    id: 0,
    image: "",
    title: "",
    subtitle: "",
    link: "",
    cta_text: "",
    badge: "",
    order: 0,
  });
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch slider data
  useEffect(() => {
    if (id) {
      fetchSlider(Number(id));
    }
  }, [id]);

  const fetchSlider = async (sliderId: number) => {
    try {
      setLoading(true);
      const response = await adminApi.get<SliderBanner>(`/admin/sliders/${sliderId}`);
      const slider = response.data;
      setFormData(slider);
      setPreviewImage(slider.image);
    } catch (err: any) {
      console.error("Error fetching slider:", err);
      MySwal.fire({
        title: "خطا!",
        text: "دریافت اطلاعات اسلایدر با خطا مواجه شد.",
        icon: "error",
        confirmButtonText: "تلاش مجدد",
      }).then(() => {
        router.push("/admin/sliders");
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setFormData((prev) => ({
          ...prev,
          image: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await adminApi.put(`/admin/sliders/${id}`, formData);
      MySwal.fire({
        title: "موفق!",
        text: "اسلایدر با موفقیت به‌روزرسانی شد.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
      router.push("/admin/sliders");
    } catch (err: any) {
      console.error("Error updating slider:", err);
      MySwal.fire({
        title: "خطا!",
        text: "به‌روزرسانی اسلایدر با خطا مواجه شد.",
        icon: "error",
        confirmButtonText: "تلاش مجدد",
      });
    } finally {
      setSaving(false);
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
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={20} />
          بازگشت
        </button>
        <h1 className="text-2xl font-bold text-gray-800">ویرایش اسلایدر تبلیغاتی</h1>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                تصویر اسلایدر
              </label>
              <div className="flex items-start gap-6">
                <div className="flex-1">
                  <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                    <div className="space-y-1 text-center">
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt="Preview"
                          className="mx-auto h-48 object-contain"
                        />
                      ) : (
                        <div>
                          <Upload className="mx-auto h-12 w-12 text-gray-400" />
                          <div className="flex text-sm text-gray-600">
                            <label className="relative cursor-pointer bg-white rounded-md font-medium text-purple-600 hover:text-purple-500">
                              <span>آپلود فایل</span>
                              <input
                                type="file"
                                className="sr-only"
                                accept="image/*"
                                onChange={handleImageUpload}
                              />
                            </label>
                            <p className="pl-1">یا فایل را اینجا بکشید</p>
                          </div>
                          <p className="text-xs text-gray-500">
                            PNG, JPG, GIF تا حجم 10MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="ml-2 -mr-1 h-5 w-5" />
                    انتخاب تصویر
                  </button>
                  {previewImage && (
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none"
                      onClick={() => {
                        setPreviewImage(null);
                        setFormData((prev) => ({ ...prev, image: "" }));
                      }}
                    >
                      <Trash2 className="ml-2 -mr-1 h-5 w-5" />
                      حذف تصویر
                    </button>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="sr-only"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                عنوان
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="عنوان اسلایدر"
              />
            </div>

            {/* Subtitle */}
            <div>
              <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 mb-2">
                زیرعنوان
              </label>
              <input
                type="text"
                id="subtitle"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="زیرعنوان اسلایدر"
              />
            </div>

            {/* Link */}
            <div>
              <label htmlFor="link" className="block text-sm font-medium text-gray-700 mb-2">
                لینک (اختیاری)
              </label>
              <input
                type="text"
                id="link"
                name="link"
                value={formData.link || ""}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="لینک هدایت"
              />
            </div>

            {/* CTA Text */}
            <div>
              <label htmlFor="cta_text" className="block text-sm font-medium text-gray-700 mb-2">
                متن دکمه (اختیاری)
              </label>
              <input
                type="text"
                id="cta_text"
                name="cta_text"
                value={formData.cta_text || ""}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="متن دکمه عملیات"
              />
            </div>

            {/* Badge */}
            <div>
              <label htmlFor="badge" className="block text-sm font-medium text-gray-700 mb-2">
                برچسب (اختیاری)
              </label>
              <input
                type="text"
                id="badge"
                name="badge"
                value={formData.badge || ""}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="برچسب ویژه"
              />
            </div>

            {/* Order */}
            <div>
              <label htmlFor="order" className="block text-sm font-medium text-gray-700 mb-2">
                ترتیب نمایش
              </label>
              <input
                type="number"
                id="order"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                placeholder="0"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              لغو
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  در حال ذخیره...
                </>
              ) : (
                <>
                  <Save size={20} />
                  به‌روزرسانی اسلایدر
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}