'use client';

import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import useAdminDashboard from '@/app/hooks/admin/useAdminDashboard';

const SalesChart: React.FC = () => {
  const { stats } = useAdminDashboard();

  // Format data for charts
  const chartData = stats?.sales_data?.map(item => ({
    name: item.display_date,
    orders: item.orders,
    revenue: item.revenue
  })) || [];

  const pieData = stats?.order_status_distribution ? [
    { name: 'در انتظار', value: stats.order_status_distribution.pending },
    { name: 'در حال پردازش', value: stats.order_status_distribution.processing },
    { name: 'ارسال شده', value: stats.order_status_distribution.shipped },
    { name: 'تحویل شده', value: stats.order_status_distribution.delivered },
    { name: 'لغو شده', value: stats.order_status_distribution.cancelled },
  ] : [];

  const COLORS = ['#4F46E5', '#10B981', '#0EA5E9', '#F59E0B', '#EF4444'];

  const salesData = stats ? [
    { name: 'محصولات', value: stats.total_products },
    { name: 'سفارشات', value: stats.total_orders },
    { name: 'کاربران', value: stats.total_users },
    { name: 'درآمد', value: stats.today_revenue },
  ] : [];

  return (
    <div className="space-y-8">
      {/* Chart Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">📊 آمار هفتگی سفارشات</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [new Intl.NumberFormat('fa-IR').format(Number(value)), 'تعداد']}
                  labelFormatter={(label: string) => `روز: ${label}`}
                />
                <Bar dataKey="orders" name="سفارشات" fill="#4F46E5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">📈 درآمد هفتگی</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis 
                  tickFormatter={(value: number) => `${(value / 1000000).toFixed(1)}M`}
                />
                <Tooltip 
                  formatter={(value: number) => [`${new Intl.NumberFormat('fa-IR').format(Number(value))} تومان`, 'درآمد']}
                  labelFormatter={(label: string) => `روز: ${label}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  name="درآمد" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  activeDot={{ r: 8 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Chart Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">🍩 وضعیت سفارشات</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }: { name: string; percent: number }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [new Intl.NumberFormat('fa-IR').format(Number(value)), 'تعداد']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">📈 خلاصه آماری</h3>
          <div className="space-y-4">
            {salesData.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">{item.name}</span>
                <span className="font-bold text-gray-800">
                  {item.name === 'درآمد' 
                    ? `${new Intl.NumberFormat('fa-IR').format(item.value)} تومان`
                    : new Intl.NumberFormat('fa-IR').format(item.value)
                  }
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-2">💡 تحلیل سریع</h4>
            <p className="text-sm text-gray-600">
              {stats ? `میانگین ارزش هر سفارش: ${new Intl.NumberFormat('fa-IR').format(Math.round(stats.average_order_value))} تومان` : 'در حال بارگذاری...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;