/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps, react/no-unescaped-entities */
"use client";

import { useState } from 'react';
import { Trash2, Eye, Search, UserCheck, UserX, Shield, User } from 'lucide-react';
import useAdminUsers from '@/app/hooks/admin/useAdminUsers';
import type { User as UserType } from '@/app/hooks/admin/useAdminUsers';

export default function UsersListPage() {
  const { users, loading, error, deleteUser, updateUserRole, refreshUsers, searchUsers } = useAdminUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);

  const handleDelete = async (id: number) => {
    const success = await deleteUser(id);
    if (success) {
      setDeleteConfirm(null);
      refreshUsers();
    }
  };

  const handleRoleUpdate = async (userId: number, newRole: 'admin' | 'customer') => {
    await updateUserRole(userId, newRole);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    searchUsers(term);
  };

  const filteredUsers = users.filter(user => {
    if (roleFilter === 'all') return true;
    return user.role === roleFilter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
        <button 
          onClick={refreshUsers}
          className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* هدر صفحه */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">👥 مدیریت کاربران</h1>
        <div className="text-sm text-gray-600">
          جمع {users.length} کاربر
        </div>
      </div>

      {/* فیلترها و جستجو */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* جستجو */}
          <div className="relative">
            <Search className="absolute right-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="جستجو بر اساس نام، تلفن یا ایمیل..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          {/* فیلتر نقش */}
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">همه نقش‌ها</option>
              <option value="admin">مدیران</option>
              <option value="customer">مشتریان</option>
            </select>
          </div>
        </div>
      </div>

      {/* جدول کاربران */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">کاربر</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">تلفن</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">ایمیل</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">وضعیت</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">نقش</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">تاریخ عضویت</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {user.profile_image ? (
                          <img
                            src={user.profile_image}
                            alt={user.full_name || 'کاربر'}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <User className="text-gray-400" size={20} />
                        )}
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.full_name || 'نام ناشخص'}
                        </div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.phone_number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.email || 'ندارد'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.is_verified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user.is_verified ? 'تایید شده' : 'تایید نشده'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={user.role || 'customer'}
                      onChange={(e) => handleRoleUpdate(user.id, e.target.value as 'admin' | 'customer')}
                      className={`text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-purple-500 ${
                        user.role === 'admin'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      <option value="customer">مشتری</option>
                      <option value="admin">مدیر</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(user.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="text-blue-600 hover:text-blue-900"
                        title="مشاهده جزئیات"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(user.id)}
                        className="text-red-600 hover:text-red-900"
                        title="حذف"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <User className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-sm font-medium text-gray-900">هیچ کاربری یافت نشد</h3>
            <p className="mt-1 text-sm text-gray-500">کاربری با این فیلترها وجود ندارد.</p>
          </div>
        )}
      </div>

      {/* مودال جزئیات کاربر */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">جزئیات کاربر</h3>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="text-center">
                  <div className="h-20 w-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                    {selectedUser.profile_image ? (
                      <img
                        src={selectedUser.profile_image}
                        alt={selectedUser.full_name || 'کاربر'}
                        className="h-20 w-20 rounded-full object-cover"
                      />
                    ) : (
                      <User className="text-gray-400" size={32} />
                    )}
                  </div>
                  <h4 className="mt-2 text-lg font-medium">{selectedUser.full_name || 'نام ناشخص'}</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="font-medium text-gray-500">شناسه:</label>
                    <p>{selectedUser.id}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">تلفن:</label>
                    <p>{selectedUser.phone_number}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">ایمیل:</label>
                    <p>{selectedUser.email || 'ندارد'}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">نقش:</label>
                    <p>{selectedUser.role === 'admin' ? 'مدیر' : 'مشتری'}</p>
                  </div>
                  <div className="col-span-2">
                    <label className="font-medium text-gray-500">آدرس:</label>
                    <p>{selectedUser.address || 'ندارد'}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">کد پستی:</label>
                    <p>{selectedUser.postal_code || 'ندارد'}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">وضعیت:</label>
                    <p>{selectedUser.is_verified ? 'تایید شده' : 'تایید نشده'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* مودال تایید حذف */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">تایید حذف</h3>
            <p className="text-gray-500 mb-6">آیا از حذف این کاربر اطمینان دارید؟ این عمل قابل بازگردانی نیست.</p>
            <div className="flex gap-4">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                حذف
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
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
