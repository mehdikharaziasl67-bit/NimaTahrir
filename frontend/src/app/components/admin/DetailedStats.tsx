'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, CreditCard } from 'lucide-react';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';

const DetailedStats: React.FC = () => {
  const { stats } = useAdminDashboard();

  // Format data for detailed statistics
  const statsData = stats ? [
    {
      title: "میانگین سفارشات روزانه",
      value: new Intl.NumberFormat('fa-IR').format(stats.today_orders),
      change: 12.5, // Mock value - would be calculated from historical data
      icon: <ShoppingCart className="text-blue-500" size={20} />,
      description: "نسبت به ماه گذشته"
    },
    {
      title: "میانگین ارزش سبد خرید",
      value: `${new Intl.NumberFormat('fa-IR').format(Math.round(stats.average_order_value))} تومان`,
      change: 8.3, // Mock value - would be calculated from historical data
      icon: <CreditCard className="text-green-500" size={20} />,
      description: "نسبت به ماه گذشته"
    },
    {
      title: "نرخ تبدیل",
      value: "3.2%", // Mock value - would be calculated from visitor data
      change: -2.1, // Mock value - would be calculated from historical data
      icon: <TrendingUp className="text-purple-500" size={20} />,
      description: "نسبت به ماه گذشته"
    },
    {
      title: "میانگین زمان پردازش",
      value: "2.4 روز", // Mock value - would be calculated from order processing times
      change: -15.6, // Mock value - would be calculated from historical data
      icon: <Package className="text-amber-500" size={20} />,
      description: "بهبود عملکرد"
    }
  ] : [];

  // Top selling products from API
  const topProducts = stats?.top_selling_products?.map((product, index) => ({
    name: product.product_name,
    sales: product.total_sold,
    revenue: `${new Intl.NumberFormat('fa-IR').format(product.total_sold * 100000)} تومان` // Mock price per item
  })) || [];

  if (!stats) {
    return (
      <div className="space-y-6">
        {/* Detailed Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white shadow rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
                <div className="p-2 bg-gray-100 rounded-full">
                  <div className="h-5 w-5 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="flex items-center mt-3">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Top Products Table */}
        <div className="bg-white shadow rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="h-5 bg-gray-200 rounded w-40"></div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right"><div className="h-4 bg-gray-200 rounded w-16"></div></th>
                  <th className="px-6 py-3 text-right"><div className="h-4 bg-gray-200 rounded w-20"></div></th>
                  <th className="px-6 py-3 text-right"><div className="h-4 bg-gray-200 rounded w-16"></div></th>
                  <th className="px-6 py-3 text-right"><div className="h-4 bg-gray-200 rounded w-20"></div></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[1, 2, 3, 4, 5].map((item) => (
                  <tr key={item} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-lg"></div>
                        <div className="mr-3">
                          <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-4 bg-gray-200 rounded w-8"></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2 ml-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-8"></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
            <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item}>
                  <div className="flex justify-between text-sm mb-1">
                    <div className="h-4 bg-gray-200 rounded w-40"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gray-300 h-2 rounded-full w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6">
            <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-start p-3 bg-white rounded-lg shadow-sm">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="mr-3">
                    <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-40"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Detailed Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white shadow rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600 text-sm">{stat.title}</p>
                <p className="text-xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className="p-2 bg-gray-100 rounded-full">
                {stat.icon}
              </div>
            </div>
            <div className={`flex items-center mt-3 text-sm ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change >= 0 ? (
                <TrendingUp size={16} className="ml-1" />
              ) : (
                <TrendingDown size={16} className="ml-1" />
              )}
              <span>{Math.abs(stat.change)}%</span>
              <span className="text-gray-500 mr-1">{stat.description}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Top Products Table */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800">🥇 پرفروش‌ترین محصولات</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  نام محصول
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تعداد فروش
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  درآمد
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  سهم از فروش
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-indigo-100 rounded-lg">
                        <Package className="text-indigo-600" size={20} />
                      </div>
                      <div className="mr-3">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{product.sales}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{product.revenue}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 ml-2">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full" 
                          style={{ width: `${100 - index * 15}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{100 - index * 15}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">🎯 اهداف ماهانه</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">فروش کل (هدف: 500 میلیون تومان)</span>
                <span className="font-medium">{new Intl.NumberFormat('fa-IR').format(Math.round(stats.today_revenue * 30))} تومان</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.min(100, Math.round((stats.today_revenue * 30) / 5000000))}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">سفارشات (هدف: 1000 عدد)</span>
                <span className="font-medium">{stats.today_orders * 30} عدد</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${Math.min(100, Math.round((stats.today_orders * 30) / 10))}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">مشتریان جدید (هدف: 500 نفر)</span>
                <span className="font-medium">{stats.new_users_this_month} نفر</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${Math.min(100, Math.round((stats.new_users_this_month) / 5))}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">🔔 اعلان‌های مهم</h3>
          <div className="space-y-3">
            <div className="flex items-start p-3 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 mt-1">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">سفارشات در انتظار</p>
                <p className="text-xs text-gray-500 mt-1">{stats.pending_orders} سفارش جدید نیاز به بررسی دارند</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 mt-1">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">محصولات کم موجودی</p>
                <p className="text-xs text-gray-500 mt-1">{stats.low_stock_products} محصول نیاز به تامین مجدد دارند</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 mt-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">عملکرد مالی</p>
                <p className="text-xs text-gray-500 mt-1">درآمد امروز {new Intl.NumberFormat('fa-IR').format(stats.today_revenue)} تومان است</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedStats;