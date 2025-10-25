"use client";

import { useState, useEffect } from 'react';
import { Trash2, Eye, Search, UserCheck, UserX, User, ShoppingCart, Calendar, Filter } from 'lucide-react';
import { useAdminApi } from '@/app/hooks/admin/useAdminApi';

interface Customer {
  id: number;
  full_name?: string;
  phone_number: string;
  email?: string;
  profile_image?: string;
  address?: string;
  postal_code?: string;
  is_verified: boolean;
  role?: 'admin' | 'customer';
  created_at: string;
  updated_at: string;
  total_orders?: number;
  total_spent?: number;
  last_order_date?: string;
}

export default function CustomersListPage() {
  const { adminApi } = useAdminApi();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [sortBy, setSortBy] = useState<string>('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Fetch customers
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    if (!adminApi) {
      console.warn('⚠️ adminApi آماده نیست');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      console.log('🔄 درخواست لیست مشتریان...');
      // Fetch all users and filter for customers only
      const response = await adminApi.get('/users');
      const allUsers = response.data;
      const customerList = allUsers.filter((user: Customer) => user.role === 'customer' || !user.role);
      
      setCustomers(customerList);
      setFilteredCustomers(customerList);
      console.log('✅ مشتریان دریافت شد:', customerList.length);
    } catch (err: any) {
      console.error('❌ خطا در دریافت مشتریان:', err);
      setError(err.response?.data?.message || 'خطا در دریافت مشتریان');
    } finally {
      setLoading(false);
    }
  };

  const deleteCustomer = async (id: number) => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای حذف مشتری آماده نیست');
      return;
    }

    try {
      console.log('🗑️ حذف مشتری:', id);
      await adminApi.delete(`/admin/users/${id}`);
      setCustomers(prev => prev.filter(customer => customer.id !== id));
      setFilteredCustomers(prev => prev.filter(customer => customer.id !== id));
      console.log('✅ مشتری با موفقیت حذف شد');
      setDeleteConfirm(null);
    } catch (err: any) {
      console.error('❌ خطا در حذف مشتری:', err);
      setError(err.response?.data?.message || 'خطا در حذف مشتری');
    }
  };

  const toggleCustomerStatus = async (id: number) => {
    if (!adminApi) {
      console.warn('⚠️ adminApi برای تغییر وضعیت مشتری آماده نیست');
      return;
    }

    try {
      console.log('🔄 تغییر وضعیت مشتری:', id);
      // This would be a custom endpoint for toggling customer status
      // For now, we'll just refresh the list
      fetchCustomers();
    } catch (err: any) {
      console.error('❌ خطا در تغییر وضعیت مشتری:', err);
      setError(err.response?.data?.message || 'خطا در تغییر وضعیت مشتری');
    }
  };

  // Filter and search customers
  useEffect(() => {
    let result = [...customers];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(customer =>
        (customer.full_name && customer.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        customer.phone_number.includes(searchTerm) ||
        (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'verified') {
        result = result.filter(customer => customer.is_verified);
      } else if (statusFilter === 'unverified') {
        result = result.filter(customer => !customer.is_verified);
      }
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.full_name || '';
          bValue = b.full_name || '';
          break;
        case 'email':
          aValue = a.email || '';
          bValue = b.email || '';
          break;
        case 'orders':
          aValue = a.total_orders || 0;
          bValue = b.total_orders || 0;
          break;
        case 'spent':
          aValue = a.total_spent || 0;
          bValue = b.total_spent || 0;
          break;
        case 'created_at':
        default:
          aValue = new Date(a.created_at).getTime();
          bValue = new Date(b.created_at).getTime();
          break;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredCustomers(result);
  }, [customers, searchTerm, statusFilter, sortBy, sortOrder]);

  const formatPrice = (price: number = 0) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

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
          onClick={fetchCustomers}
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
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🙋 مدیریت مشتریان</h1>
          <p className="text-gray-600 mt-1">مدیریت مشتریان و مشاهده فعالیت‌های آن‌ها</p>
        </div>
        <div className="text-sm text-gray-600">
          جمع {filteredCustomers.length} مشتری
        </div>
      </div>

      {/* آمار کلی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">کل مشتریان</p>
              <p className="text-2xl font-bold text-blue-600">{customers.length}</p>
            </div>
            <User className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">مشتریان تایید شده</p>
              <p className="text-2xl font-bold text-green-600">
                {customers.filter(c => c.is_verified).length}
              </p>
            </div>
            <UserCheck className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">سفارشات امروز</p>
              <p className="text-2xl font-bold text-purple-600">24</p>
            </div>
            <ShoppingCart className="text-purple-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">درآمد امروز</p>
              <p className="text-xl font-bold text-rose-600">2,450,000 تومان</p>
            </div>
            <Calendar className="text-rose-600" size={32} />
          </div>
        </div>
      </div>

      {/* فیلترها و جستجو */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* جستجو */}
          <div className="relative md:col-span-2">
            <Search className="absolute right-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="جستجو بر اساس نام، تلفن یا ایمیل..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* فیلتر وضعیت */}
          <div className="relative">
            <Filter className="absolute right-3 top-3 text-gray-400" size={20} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="verified">تایید شده</option>
              <option value="unverified">تایید نشده</option>
            </select>
          </div>
          
          {/* مرتب‌سازی */}
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="created_at">تاریخ عضویت</option>
              <option value="name">نام</option>
              <option value="email">ایمیل</option>
              <option value="orders">تعداد سفارشات</option>
              <option value="spent">مجموع خرید</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      {/* جدول مشتریان */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">مشتری</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">تلفن</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">ایمیل</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">وضعیت</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">سفارشات</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">مجموع خرید</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">تاریخ عضویت</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {customer.profile_image ? (
                          <img
                            src={customer.profile_image}
                            alt={customer.full_name || 'مشتری'}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <User className="text-gray-400" size={20} />
                        )}
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {customer.full_name || 'نام ناشخص'}
                        </div>
                        <div className="text-sm text-gray-500">ID: {customer.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {customer.phone_number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {customer.email || 'ندارد'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      customer.is_verified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {customer.is_verified ? 'تایید شده' : 'تایید نشده'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {customer.total_orders || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(customer.total_spent)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(customer.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="text-blue-600 hover:text-blue-900"
                        title="مشاهده جزئیات"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(customer.id)}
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

        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <User className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-sm font-medium text-gray-900">هیچ مشتری‌ای یافت نشد</h3>
            <p className="mt-1 text-sm text-gray-500">مشتری‌ای با این فیلترها وجود ندارد.</p>
          </div>
        )}
      </div>

      {/* مودال جزئیات مشتری */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">جزئیات مشتری</h3>
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="text-center">
                  <div className="h-20 w-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                    {selectedCustomer.profile_image ? (
                      <img
                        src={selectedCustomer.profile_image}
                        alt={selectedCustomer.full_name || 'مشتری'}
                        className="h-20 w-20 rounded-full object-cover"
                      />
                    ) : (
                      <User className="text-gray-400" size={32} />
                    )}
                  </div>
                  <h4 className="mt-2 text-lg font-medium">{selectedCustomer.full_name || 'نام ناشخص'}</h4>
                  <p className="text-sm text-gray-500">مشتری #{selectedCustomer.id}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">شناسه:</label>
                    <p>{selectedCustomer.id}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">تلفن:</label>
                    <p>{selectedCustomer.phone_number}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">ایمیل:</label>
                    <p>{selectedCustomer.email || 'ندارد'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">وضعیت:</label>
                    <p>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        selectedCustomer.is_verified 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedCustomer.is_verified ? 'تایید شده' : 'تایید نشده'}
                      </span>
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">تعداد سفارشات:</label>
                    <p>{selectedCustomer.total_orders || 0}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">مجموع خرید:</label>
                    <p>{formatPrice(selectedCustomer.total_spent)}</p>
                  </div>
                  <div className="col-span-2 bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">آدرس:</label>
                    <p>{selectedCustomer.address || 'ندارد'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">کد پستی:</label>
                    <p>{selectedCustomer.postal_code || 'ندارد'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="font-medium text-gray-500">تاریخ عضویت:</label>
                    <p>{formatDate(selectedCustomer.created_at)}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => setSelectedCustomer(null)}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300"
                  >
                    بستن
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(selectedCustomer.id)}
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700"
                  >
                    حذف مشتری
                  </button>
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
            <p className="text-gray-500 mb-6">آیا از حذف این مشتری اطمینان دارید؟ این عمل قابل بازگردانی نیست.</p>
            <div className="flex gap-4">
              <button
                onClick={() => deleteCustomer(deleteConfirm)}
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