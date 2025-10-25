<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\JsonResponse;

class ProductsController extends Controller
{
    public function index()
    {
        $products = Product::all()->map(function ($product) {
            $product->image_url = asset('storage/images/' . $product->image);
            return $product;
        });

        return response()->json($products);
    }
    public function latestProduct()
    {
        $products = Product::where('is_active', true)
            ->latest() // استفاده از latest() که به طور خودکار از timeinput استفاده می‌کند
            ->take(8)
            ->get()
            ->map(function ($product) {
                $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
                return $product;
            });

        return response()->json($products);
    }


    public function featuredProduct()
    {
        $products = Product::where('is_active', true)
            ->where('is_featured', true)
            ->latest() // استفاده از latest() که به طور خودکار از timeinput استفاده می‌کند
            ->take(8)
            ->get()
            ->map(function ($product) {
                $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
                return $product;
            });

        return response()->json($products);
    }

    public function discountsProduct()
    {
        $products = Product::where('is_active', true)
            ->whereNotNull('discount_price')   // فقط محصولات تخفیف دار
            ->latest()         // استفاده از latest() که به طور خودکار از timeinput استفاده می‌کند
            ->take(8)
            ->get()
            ->map(function ($product) {
                $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
                return $product;
            });

        return response()->json($products);
    }


    public function popularProduct()
    {
        // 8 محصول فعال آخر بر اساس timeinput
        $products = Product::where('is_active', true)
            ->latest() // استفاده از latest() که به طور خودکار از timeinput استفاده می‌کند
            ->take(8)
            ->get()
            ->map(function ($product) {
                $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
                return $product;
            });

        return response()->json($products);
    }
     public function show($id)
    {

        $product = Product::findOrFail($id);
        $product->image_url = asset('storage/images/' . $product->image);

        return response()->json($product);
    }
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'discount' => 'nullable|numeric',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($data);

        return response()->json($product, 201);
    }

    // Admin Methods
    public function getDashboardStats()
    {
        try {
            $stats = [
                'total_products' => Product::count(),
                'total_orders' => Order::count(),
                'total_users' => User::count(),
                'today_orders' => Order::whereDate('created_at', today())->count(),
                'today_revenue' => Order::whereDate('created_at', today())
                    ->where('payment_status', 'paid')
                    ->sum('total_amount'),
                'pending_orders' => Order::where('status', 'pending')->count(),
                'low_stock_products' => Product::where('stock', '<', 5)->count(),
                'new_users_this_month' => User::whereMonth('created_at', now()->month)
                    ->whereYear('created_at', now()->year)
                    ->count(),
            ];
        } catch (\Exception $e) {
            // اگر جدول orders وجود نداشته باشد، مقادیر پیش‌فرض برگردان
            $stats = [
                'total_products' => Product::count(),
                'total_orders' => 0,
                'total_users' => User::count(),
                'today_orders' => 0,
                'today_revenue' => 0,
                'pending_orders' => 0,
                'low_stock_products' => Product::where('stock', '<', 5)->count(),
                'new_users_this_month' => User::whereMonth('created_at', now()->month)
                    ->whereYear('created_at', now()->year)
                    ->count(),
            ];
        }

        return response()->json($stats);
    }

    // public function adminIndex()
    // {
    //     $products = Product::with('category')
    //         ->latest() // استفاده از latest() که به طور خودکار از custom timestamp استفاده می‌کند
    //         ->get()
    //         ->map(function ($product) {
    //             $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
    //             return $product;
    //         });

    //     return response()->json($products);
    // }
    public function adminIndex(Request $request): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 0);

        $query = Product::with('category')->orderByDesc('timeinput'); // ✅

        if ($request->filled('q')) {
            $q = $request->query('q');
            $query->where(function ($qBuilder) use ($q) {
                $qBuilder->where('title', 'like', "%{$q}%") // ✅ به جای name
                        ->orWhere('slug', 'like', "%{$q}%")
                        ->orWhere('sku', 'like', "%{$q}%");
            });
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->query('category_id'));
        }

        if ($perPage > 0) {
            $paginator = $query->paginate($perPage);

            $paginator->getCollection()->transform(function ($product) {
                $product->image_url = $product->image
                    ? Storage::disk('public')->url('images/' . $product->image)
                    : null;
                return $product;
            });

            return response()->json([
                'success' => true,
                'data' => $paginator->items(),
                'meta' => [
                    'current_page' => $paginator->currentPage(),
                    'per_page' => $paginator->perPage(),
                    'total' => $paginator->total(),
                    'last_page' => $paginator->lastPage(),
                ],
            ]);
        }

        $products = $query->get()->map(function ($product) {
            $product->image_url = $product->image
                ? Storage::disk('public')->url('images/' . $product->image)
                : null;
            return $product;
        });

        return response()->json([
            'success' => true,
            'data' => $products,
        ]);
    }


    public function adminShow($id)
    {
        $product = Product::with('category')->findOrFail($id);
        $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;

        return response()->json($product);
    }

    public function adminStore(Request $request)
    {
        $data = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:products',
            'sku' => 'nullable|string|max:255|unique:products',
            'description' => 'nullable|string',
            'short_description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'dimensions' => 'nullable|string',
            'brand' => 'nullable|string|max:255',
            'tags' => 'nullable|string',
            'status' => 'required|in:active,inactive',
            'is_active' => 'sometimes|boolean',
            'is_featured' => 'sometimes|boolean',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
            'image' => 'nullable|image|max:2048'
        ]);

        // تولید خودکار slug اگر ارائه نشده باشد
        if (empty($data['slug'])) {
            $data['slug'] = \Str::slug($data['title']);
        }

        // تنظیم is_active بر اساس status
        if (!isset($data['is_active'])) {
            $data['is_active'] = $data['status'] === 'active';
        }

        // آپلود تصویر
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($data);
        $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;

        return response()->json($product, 201);
    }

    public function adminUpdate(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $data = $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:products,slug,' . $id,
            'sku' => 'sometimes|string|max:255|unique:products,sku,' . $id,
            'description' => 'nullable|string',
            'short_description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'stock' => 'sometimes|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'dimensions' => 'nullable|string',
            'brand' => 'nullable|string|max:255',
            'tags' => 'nullable|string',
            'status' => 'sometimes|in:active,inactive',
            'is_active' => 'sometimes|boolean',
            'is_featured' => 'sometimes|boolean',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
            'image' => 'nullable|image|max:2048'
        ]);

        // تنظیم is_active بر اساس status اگر status بروزرسانی شده
        if (isset($data['status']) && !isset($data['is_active'])) {
            $data['is_active'] = $data['status'] === 'active';
        }

        // آپلود تصویر جدید
        if ($request->hasFile('image')) {
            // حذف تصویر قدیمی
            if ($product->image) {
                \Storage::disk('public')->delete('products/' . $product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($data);
        $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;

        return response()->json($product);
    }

    public function adminDestroy($id)
    {
        $product = Product::findOrFail($id);

        // حذف تصویر
        if ($product->image) {
            \Storage::disk('public')->delete('products/' . $product->image);
        }

        $product->delete();

        return response()->json(['message' => 'محصول با موفقیت حذف شد']);
    }

    // متد جدید برای دریافت محصولات بر اساس slug دسته‌بندی
    public function productsByCategorySlug($slug)
    {
        // پیدا کردن دسته‌بندی بر اساس slug
        $category = Category::where('slug', $slug)->first();

        if (!$category) {
            return response()->json(['message' => 'دسته‌بندی یافت نشد'], 404);
        }

        // دریافت محصولات مربوط به این دسته‌بندی
        $products = Product::where('category_id', $category->id)
            ->where('is_active', true)
            ->get()
            ->map(function ($product) {
                $product->image_url = $product->image ? asset('storage/images/' . $product->image) : null;
                return $product;
            });

        return response()->json($products);
    }
}
