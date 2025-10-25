<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        $today = Carbon::today();
        $startOfMonth = Carbon::now()->startOfMonth();
        $startOfYear = Carbon::now()->startOfYear();

        // Get basic statistics
        $totalProducts = Product::count();
        $totalOrders = Order::count();
        $totalUsers = User::count();
        $todayOrders = Order::whereDate('created_at', $today)->count();
        $todayRevenue = Order::whereDate('created_at', $today)->sum('total_amount');
        $pendingOrders = Order::where('status', 'pending')->count();
        $lowStockProducts = Product::where('stock', '<', 5)->count();
        $newUsersThisMonth = User::where('created_at', '>=', $startOfMonth)->count();

        // Sales data for the last 7 days (real data from database)
        $salesData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $ordersCount = Order::whereDate('created_at', $date)->count();
            $revenue = Order::whereDate('created_at', $date)->sum('total_amount');

            $salesData[] = [
                'date' => $date->format('Y-m-d'),
                'display_date' => $date->format('d M'),
                'orders' => $ordersCount,
                'revenue' => (float) $revenue
            ];
        }

        // Order status distribution
        $orderStatusDistribution = [
            'pending' => Order::where('status', 'pending')->count(),
            'processing' => Order::where('status', 'processing')->count(),
            'shipped' => Order::where('status', 'shipped')->count(),
            'delivered' => Order::where('status', 'delivered')->count(),
            'cancelled' => Order::where('status', 'cancelled')->count(),
        ];

        // Top selling products (last 30 days)
        $topSellingProducts = OrderItem::select('product_name', \DB::raw('SUM(quantity) as total_sold'))
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.created_at', '>=', Carbon::now()->subDays(30))
            ->groupBy('product_name')
            ->orderBy('total_sold', 'desc')
            ->limit(5)
            ->get();

        // Revenue by month for the current year
        $monthlyRevenue = [];
        for ($i = 0; $i < 12; $i++) {
            $month = $startOfYear->copy()->addMonths($i);
            $revenue = Order::whereYear('created_at', $month->year)
                ->whereMonth('created_at', $month->month)
                ->sum('total_amount');

            $monthlyRevenue[] = [
                'month' => $month->format('M'),
                'revenue' => (float) $revenue
            ];
        }

        // User registration trend (last 30 days)
        $userRegistrationData = [];
        for ($i = 29; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $count = User::whereDate('created_at', $date)->count();

            $userRegistrationData[] = [
                'date' => $date->format('Y-m-d'),
                'display_date' => $date->format('d M'),
                'registrations' => $count
            ];
        }

        // Average order value
        $averageOrderValue = $totalOrders > 0 ?
            Order::avg('total_amount') : 0;

        // Recent orders (last 5)
        $recentOrders = Order::with('user')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->id,
                    'user_name' => $order->user ? $order->user->full_name : 'کاربر ناشناس',
                    'total_amount' => (float) $order->total_amount,
                    'status' => $order->status,
                    'created_at' => $order->created_at->format('Y-m-d H:i')
                ];
            });

        return response()->json([
            // Basic stats
            'total_products' => $totalProducts,
            'total_orders' => $totalOrders,
            'total_users' => $totalUsers,
            'today_orders' => $todayOrders,
            'today_revenue' => (float) $todayRevenue,
            'pending_orders' => $pendingOrders,
            'low_stock_products' => $lowStockProducts,
            'new_users_this_month' => $newUsersThisMonth,

            // Charts data
            'sales_data' => $salesData,
            'order_status_distribution' => $orderStatusDistribution,
            'monthly_revenue' => $monthlyRevenue,
            'user_registration_data' => $userRegistrationData,

            // Additional metrics
            'average_order_value' => (float) $averageOrderValue,
            'top_selling_products' => $topSellingProducts,
            'recent_orders' => $recentOrders,
        ]);
    }
}
