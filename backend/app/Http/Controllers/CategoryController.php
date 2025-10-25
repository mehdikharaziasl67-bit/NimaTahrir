<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Cache;

class CategoryController extends Controller
{
    public function categories(): JsonResponse
    {
        // واکشی همهٔ دسته‌های فعال در یک کوئری
        $categories = Category::where('status', 'active')
            ->orderBy('order', 'asc')
            ->get(['id', 'parent_id', 'name', 'slug', 'order', 'status', 'icon', 'image', 'description']);

        // گروه‌بندی بر اساس parent_id
        $grouped = $categories->groupBy('parent_id');

        // تابع بازگشتی برای ساخت درخت
        $build = function ($parentId) use (&$build, $grouped) {
            return ($grouped->get($parentId) ?? collect())
                ->map(function ($cat) use ($build) {
                    $data = $cat->toArray();
                    $data['children'] = $build($cat->id)->values()->all();
                    return $data;
                })->values();
        };

        // درخت نهایی (ریشه‌هایی که parent_id = null دارند)
        $tree = $build(null)->values()->all();

        return response()->json($tree);
    }

    public function getAllCategories()
    {
        // Cache the result for 10 minutes to improve performance
        return Cache::remember('all_categories_with_children_count', 600, function () {
            // دریافت همه دسته‌ها
            $categories = Category::select('id', 'name', 'slug', 'image')
                ->orderBy('id')
                ->get();

            // اضافه کردن تعداد زیردسته‌ها به هر دسته
            $categoriesWithCount = $categories->map(function ($category) {
                $category->children_count = Category::where('parent_id', $category->id)->count();
                return $category;
            });

            return response()->json($categoriesWithCount);
        });
    }

    public function getUniqueParents()
    {
        // گرفتن تمام parent_id های یکتا که حداقل یک child دارند
        $parentIds = Category::whereNotNull('parent_id')
            ->distinct()
            ->pluck('parent_id');
        $parents = Category::whereIn('id', $parentIds)
            ->get(['id', 'name', 'slug', 'image'])
            ->sortBy('order');
        $parents = $parents->map(function ($parent) {
            // Check if image column contains a full URL or just a path
            if (filter_var($parent->image, FILTER_VALIDATE_URL)) {
                // Already a full URL
                return $parent;
            } else {
                // Convert to full URL
                $parent->image = asset('storage/' . $parent->image);
                return $parent;
            }
        

            
        });
        // گرفتن رکوردهای parent واقعی بدون تکراری
        return response()->json($parents);
    }

    // API برای پنل مدیریت - لیست همه دسته‌ها
    public function index(): JsonResponse
    {
        $categories = Category::with(['parent', 'children'])
            ->orderBy('order', 'asc')
            ->get();

        return response()->json($categories);
    }

    // API برای پنل مدیریت - نمایش یک دسته
    public function show($id): JsonResponse
    {
        $category = Category::with(['parent', 'children'])->findOrFail($id);
        return response()->json($category);
    }

    // API برای پنل مدیریت - ایجاد دسته جدید
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:255',
            'order' => 'integer|min:0',
            'status' => 'in:active,inactive',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'meta_keywords' => 'nullable|string|max:500',
        ]);

        $category = Category::create([
            'name' => $request->name,
            'slug' => $this->generateUniqueSlug($request->name),
            'parent_id' => $request->parent_id,
            'description' => $request->description,
            'icon' => $request->icon,
            'image' => $request->image,
            'order' => $request->order ?? 0,
            'status' => $request->status ?? 'active',
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_keywords' => $request->meta_keywords,
        ]);

        // Clear cache when a category is created
        Cache::forget('all_categories_with_children_count');

        return response()->json($category, 201);
    }

    // API برای پنل مدیریت - به‌روزرسانی دسته
    public function update(Request $request, $id): JsonResponse
    {
        $category = Category::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'parent_id' => [
                'nullable',
                'exists:categories,id',
                Rule::notIn([$id]) // نمی‌تواند والد خودش باشد
            ],
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:255',
            'order' => 'integer|min:0',
            'status' => 'in:active,inactive',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'meta_keywords' => 'nullable|string|max:500',
        ]);

        // بررسی چرخه در درخت (prevent circular reference)
        if ($request->parent_id && $this->wouldCreateCircularReference($id, $request->parent_id)) {
            return response()->json(['error' => 'Cannot create circular reference'], 400);
        }

        $category->update([
            'name' => $request->name,
            'slug' => $this->generateUniqueSlug($request->name, $id),
            'parent_id' => $request->parent_id,
            'description' => $request->description,
            'icon' => $request->icon,
            'image' => $request->image,
            'order' => $request->order ?? 0,
            'status' => $request->status ?? 'active',
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_keywords' => $request->meta_keywords,
        ]);

        // Clear cache when a category is updated
        Cache::forget('all_categories_with_children_count');

        return response()->json($category);
    }

    // API برای پنل مدیریت - حذف دسته
    public function destroy($id): JsonResponse
    {
        $category = Category::findOrFail($id);

        // بررسی وجود زیردسته‌ها
        if ($category->children()->count() > 0) {
            return response()->json(['error' => 'Cannot delete category with subcategories'], 400);
        }

        // بررسی وجود محصولات
        if ($category->products()->count() > 0) {
            return response()->json(['error' => 'Cannot delete category with products'], 400);
        }

        $category->delete();

        // Clear cache when a category is deleted
        Cache::forget('all_categories_with_children_count');

        return response()->json(['message' => 'Category deleted successfully']);
    }

    // API برای پنل مدیریت - تغییر وضعیت دسته
    public function toggleStatus($id): JsonResponse
    {
        $category = Category::findOrFail($id);
        $category->status = $category->status === 'active' ? 'inactive' : 'active';
        $category->save();

        // Clear cache when a category status is toggled
        Cache::forget('all_categories_with_children_count');

        return response()->json($category);
    }

    // API برای پنل مدیریت - دریافت درخت کامل دسته‌ها
    public function tree(): JsonResponse
    {
        $categories = Category::orderBy('order', 'asc')->get();

        $grouped = $categories->groupBy('parent_id');

        $build = function ($parentId) use (&$build, $grouped) {
            return ($grouped->get($parentId) ?? collect())
                ->map(function ($cat) use ($build) {
                    $data = $cat->toArray();
                    $data['children'] = $build($cat->id)->values()->all();
                    return $data;
                })->values();
        };

        $tree = $build(null)->values()->all();

        return response()->json($tree);
    }

    // تابع کمکی برای تولید slug یکتا
    private function generateUniqueSlug($name, $excludeId = null): string
    {
        $slug = Str::slug($name);
        $originalSlug = $slug;
        $counter = 1;

        while (Category::where('slug', $slug)->when($excludeId, function ($query) use ($excludeId) {
            return $query->where('id', '!=', $excludeId);
        })->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    // تابع کمکی برای بررسی چرخه در درخت
    private function wouldCreateCircularReference($categoryId, $parentId): bool
    {
        $current = Category::find($parentId);

        while ($current) {
            if ($current->id === $categoryId) {
                return true;
            }
            $current = $current->parent;
        }

        return false;
    }
}