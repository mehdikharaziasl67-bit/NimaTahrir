/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Shield, UserCheck, UserX, Phone, Mail, Calendar, Crown } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

interface Admin {
  id: number;
  full_name: string;
  phone_number?: string;
  email?: string;
  permissions: string[];
  is_active: boolean;
  is_super_admin: boolean;
  last_login_at?: string;
  created_at: string;
  login_method: 'phone' | 'email';
}

interface Permission {
  [key: string]: string;
}

export default function AdminsManagePage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [permissions, setPermissions] = useState<Permission>({});
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const { adminApi } = useAdminApi();
  
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    email: '',
    login_method: 'phone' as 'phone' | 'email',
    permissions: [] as string[],
    is_active: true
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (adminApi) {
      fetchAdmins();
      fetchPermissions();
    }
  }, [adminApi]);

  const fetchAdmins = async () => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای دریافت لیست ادمین‌ها آماده نیست');
      return;
    }
    
    try {
      console.log('👥 دریافت لیست ادمین‌ها...');
      const response = await adminApi.get<Admin[]>('/admins');
      setAdmins(response.data);
      console.log('✅ لیست ادمین‌ها دریافت شد:', response.data.length);
    } catch (error: any) {
      console.error('❌ خطا در دریافت لیست ادمین‌ها:', error);
      toast.error('خطا در دریافت لیست ادمین‌ها');
    } finally {
      setLoading(false);
    }
  };

  const fetchPermissions = async () => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای دریافت مجوزها آماده نیست');
      return;
    }
    
    try {
      console.log('🔐 دریافت مجوزها...');
      const response = await adminApi.get<Permission>('/permissions');
      setPermissions(response.data);
      console.log('✅ مجوزها دریافت شد');
    } catch (error: any) {
      console.error('❌ خطا در دریافت مجوزها:', error);
      // مقادیر پیش‌فرض در صورت خطا
      setPermissions({
        'manage_users': 'مدیریت کاربران',
        'manage_products': 'مدیریت محصولات',
        'manage_orders': 'مدیریت سفارشات'
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.full_name.trim()) {
      errors.full_name = 'نام و نام خانوادگی الزامی است';
    }
    
    if (formData.login_method === 'phone') {
      if (!formData.phone_number || formData.phone_number.length !== 11) {
        errors.phone_number = 'شماره موبایل باید 11 رقم باشد';
      }
    } else {
      if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'ایمیل معتبر وارد کنید';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!adminApi) {
      toast.error('سیستم آماده نیست');
      return;
    }

    try {
      const submitData = {
        ...formData,
        phone_number: formData.login_method === 'phone' ? formData.phone_number : null,
        email: formData.login_method === 'email' ? formData.email : null,
      };

      if (editingAdmin) {
        console.log('✏️ ویرایش ادمین:', editingAdmin.id);
        await adminApi.put(`/admins/${editingAdmin.id}`, submitData);
        toast.success('ادمین با موفقیت ویرایش شد');
      } else {
        console.log('➕ ایجاد ادمین جدید');
        await adminApi.post('/admins', submitData);
        toast.success('ادمین جدید با موفقیت ایجاد شد');
      }
      
      await fetchAdmins();
      closeModal();
    } catch (error: any) {
      console.error('❌ خطا در عملیات ادمین:', error);
      toast.error(error.response?.data?.message || 'خطا در عملیات');
    }
  };

  const handleDelete = async (id: number) => {
    if (!adminApi) {
      toast.error('سیستم آماده نیست');
      return;
    }
    
    try {
      console.log('🗑️ حذف ادمین:', id);
      await adminApi.delete(`/admins/${id}`);
      toast.success('ادمین با موفقیت حذف شد');
      await fetchAdmins();
      setShowDeleteConfirm(null);
    } catch (error: any) {
      console.error('❌ خطا در حذف ادمین:', error);
      toast.error(error.response?.data?.message || 'خطا در حذف ادمین');
    }
  };

  const toggleAdminStatus = async (id: number) => {
    if (!adminApi) {
      toast.error('سیستم آماده نیست');
      return;
    }
    
    try {
      console.log('🔄 تغییر وضعیت ادمین:', id);
      const response = await adminApi.put(`/admins/${id}/toggle-status`);
      toast.success('وضعیت ادمین تغییر کرد');
      await fetchAdmins();
    } catch (error: any) {
      console.error('❌ خطا در تغییر وضعیت:', error);
      toast.error(error.response?.data?.message || 'خطا در تغییر وضعیت');
    }
  };

  const openModal = (admin?: Admin) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({
        full_name: admin.full_name,
        phone_number: admin.phone_number || '',
        email: admin.email || '',
        login_method: admin.login_method,
        permissions: admin.permissions,
        is_active: admin.is_active
      });
    } else {
      setEditingAdmin(null);
      setFormData({
        full_name: '',
        phone_number: '',
        email: '',
        login_method: 'phone',
        permissions: [],
        is_active: true
      });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingAdmin(null);
    setFormData({
      full_name: '',
      phone_number: '',
      email: '',
      login_method: 'phone',
      permissions: [],
      is_active: true
    });
    setFormErrors({});
  };

  const handlePermissionChange = (permission: string) => {
    const newPermissions = formData.permissions.includes(permission)
      ? formData.permissions.filter(p => p !== permission)
      : [...formData.permissions, permission];
    
    setFormData({ ...formData, permissions: newPermissions });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">مدیریت ادمین‌ها</h1>
          <p className="text-gray-600 mt-1">مدیریت حساب‌های ادمین و مجوزها</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          ادمین جدید
        </button>
      </div>

      {/* آمار کلی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">کل ادمین‌ها</p>
              <p className="text-2xl font-bold text-gray-900">{admins.length}</p>
            </div>
            <Shield className="text-purple-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">سوپر ادمین‌ها</p>
              <p className="text-2xl font-bold text-yellow-600">{admins.filter(admin => admin.is_super_admin).length}</p>
            </div>
            <Crown className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">فعال</p>
              <p className="text-2xl font-bold text-green-600">{admins.filter(admin => admin.is_active).length}</p>
            </div>
            <UserCheck className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">غیرفعال</p>
              <p className="text-2xl font-bold text-red-600">{admins.filter(admin => !admin.is_active).length}</p>
            </div>
            <UserX className="text-red-600" size={32} />
          </div>
        </div>
      </div>

      {/* جدول ادمین‌ها */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">ادمین</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">اطلاعات تماس</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">مجوزها</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">وضعیت</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">آخرین ورود</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {admins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                        {admin.is_super_admin ? (
                          <Crown className="text-yellow-600" size={20} />
                        ) : (
                          <Shield className="text-purple-600" size={20} />
                        )}
                      </div>
                      <div className="mr-3">
                        <p className="text-sm font-medium text-gray-900">{admin.full_name}</p>
                        <p className="text-xs text-gray-500">
                          {admin.is_super_admin ? 'سوپر ادمین' : 'ادمین'}
                        </p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {admin.phone_number && (
                        <div className="flex items-center gap-1 mb-1">
                          <Phone size={14} className="text-gray-400" />
                          <span>{admin.phone_number}</span>
                        </div>
                      )}
                      {admin.email && (
                        <div className="flex items-center gap-1">
                          <Mail size={14} className="text-gray-400" />
                          <span>{admin.email}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {admin.permissions.slice(0, 2).map((permission) => (
                        <span
                          key={permission}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                        >
                          {permissions[permission] || permission}
                        </span>
                      ))}
                      {admin.permissions.length > 2 && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          +{admin.permissions.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleAdminStatus(admin.id)}
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        admin.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {admin.is_active ? (
                        <>
                          <UserCheck size={12} className="ml-1" />
                          فعال
                        </>
                      ) : (
                        <>
                          <UserX size={12} className="ml-1" />
                          غیرفعال
                        </>
                      )}
                    </button>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {admin.last_login_at ? (
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {formatDate(admin.last_login_at)}
                      </div>
                    ) : (
                      <span className="text-gray-400">هیچ‌گاه</span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openModal(admin)}
                        className="text-purple-600 hover:text-purple-900"
                        title="ویرایش"
                      >
                        <Edit2 size={16} />
                      </button>
                      {!admin.is_super_admin && (
                        <button
                          onClick={() => setShowDeleteConfirm(admin.id)}
                          className="text-red-600 hover:text-red-900"
                          title="حذف"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {admins.length === 0 && (
          <div className="text-center py-12">
            <Shield className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-sm font-medium text-gray-900">هیچ ادمینی یافت نشد</h3>
            <p className="mt-1 text-sm text-gray-500">ادمین جدید ایجاد کنید.</p>
          </div>
        )}
      </div>

      {/* مودال ایجاد/ویرایش ادمین */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingAdmin ? 'ویرایش ادمین' : 'ایجاد ادمین جدید'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* نام */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    formErrors.full_name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="نام و نام خانوادگی"
                />
                {formErrors.full_name && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.full_name}</p>
                )}
              </div>

              {/* روش ورود */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  روش ورود *
                </label>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, login_method: 'phone' })}
                    className={`flex-1 py-2 px-3 rounded-md text-sm transition-all ${
                      formData.login_method === 'phone'
                        ? 'bg-white text-purple-600 shadow-sm'
                        : 'text-gray-600'
                    }`}
                  >
                    شماره موبایل
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, login_method: 'email' })}
                    className={`flex-1 py-2 px-3 rounded-md text-sm transition-all ${
                      formData.login_method === 'email'
                        ? 'bg-white text-purple-600 shadow-sm'
                        : 'text-gray-600'
                    }`}
                  >
                    ایمیل
                  </button>
                </div>
              </div>

              {/* اطلاعات تماس */}
              {formData.login_method === 'phone' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    شماره موبایل *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone_number}
                    onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      formErrors.phone_number ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="09123456789"
                    dir="ltr"
                  />
                  {formErrors.phone_number && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.phone_number}</p>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ایمیل *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      formErrors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="admin@example.com"
                    dir="ltr"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                  )}
                </div>
              )}

              {/* مجوزها */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  مجوزها
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto border rounded-lg p-3">
                  {Object.entries(permissions).map(([key, value]) => (
                    <label key={key} className="flex items-center space-x-2 space-x-reverse">
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(key)}
                        onChange={() => handlePermissionChange(key)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700">{value}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* وضعیت فعالیت */}
              <div>
                <label className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-sm text-gray-700">فعال</span>
                </label>
              </div>

              {/* دکمه‌ها */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingAdmin ? 'ویرایش' : 'ایجاد'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* مودال تایید حذف */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm mx-4">
            <h3 className="text-lg font-medium mb-4">تایید حذف</h3>
            <p className="text-gray-600 mb-6">آیا از حذف این ادمین اطمینان دارید؟</p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
              >
                حذف
              </button>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}