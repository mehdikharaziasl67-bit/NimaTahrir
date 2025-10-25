<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Log;

class AdminController extends Controller
{
    /**
     * Check if a user is a super admin
     */
    private function isSuperAdmin(User $user): bool
    {
        // Check if the method exists before calling it
        if (method_exists($user, 'isSuperAdmin')) {
            return $user->isSuperAdmin();
        }

        // Fallback implementation
        return $user->role === 'super_admin' ||
               (in_array($user->role, ['admin', 'super_admin']) &&
                in_array('super_admin', $user->permissions ?? []));
    }

    /**
     * نمایش لیست تمام ادمین‌ها
     */
    public function index()
    {
        $admins = User::where('role', 'admin')
                     ->orderBy('created_at', 'desc')
                     ->get()
                     ->map(function ($admin) {
                         /** @var User $admin */
                         return [
                             'id' => $admin->id,
                             'full_name' => $admin->full_name,
                             'phone_number' => $admin->phone_number,
                             'email' => $admin->email,
                             'permissions' => $admin->permissions,
                             'is_active' => $admin->is_active,
                             'last_login_at' => $admin->last_login_at,
                             'created_at' => $admin->created_at,
                             'is_super_admin' => $this->isSuperAdmin($admin),
                         ];
                     });

        return response()->json($admins);
    }

    /**
     * نمایش جزئیات یک ادمین
     */
    public function show($id)
    {
        /** @var User $admin */
        $admin = User::where('role', 'admin')->findOrFail($id);

        return response()->json([
            'id' => $admin->id,
            'full_name' => $admin->full_name,
            'phone_number' => $admin->phone_number,
            'email' => $admin->email,
            'permissions' => $admin->permissions,
            'is_active' => $admin->is_active,
            'last_login_at' => $admin->last_login_at,
            'created_at' => $admin->created_at,
            'is_super_admin' => $this->isSuperAdmin($admin),
        ]);
    }

    /**
     * ایجاد ادمین جدید
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'full_name' => 'required|string|max:255',
            'phone_number' => 'nullable|string|unique:users,phone_number',
            'email' => 'nullable|email|unique:users,email',
            'permissions' => 'array',
            'permissions.*' => 'string|in:' . implode(',', array_keys(User::AVAILABLE_PERMISSIONS)),
            'is_active' => 'boolean',
            'login_method' => 'required|in:phone,email'
        ]);

        // حداقل یکی از شماره تلفن یا ایمیل باید موجود باشد
        if (empty($data['phone_number']) && empty($data['email'])) {
            throw ValidationException::withMessages([
                'contact' => 'حداقل یکی از شماره تلفن یا ایمیل الزامی است'
            ]);
        }

        // اگر روش ورود تلفن است، شماره تلفن الزامی است
        if ($data['login_method'] === 'phone' && empty($data['phone_number'])) {
            throw ValidationException::withMessages([
                'phone_number' => 'برای روش ورود با تلفن، شماره تلفن الزامی است'
            ]);
        }

        // اگر روش ورود ایمیل است، ایمیل الزامی است
        if ($data['login_method'] === 'email' && empty($data['email'])) {
            throw ValidationException::withMessages([
                'email' => 'برای روش ورود با ایمیل، آدرس ایمیل الزامی است'
            ]);
        }

        // اطمینان از اینکه فیلد ایمیل هرگز null نباشد
        if (!isset($data['email']) || is_null($data['email']) || $data['email'] === null) {
            $data['email'] = '';
        }

        $data['role'] = 'admin';
        $data['is_verified'] = true; // ادمین‌ها به صورت پیش‌فرض تایید شده هستند
        $data['is_active'] = $data['is_active'] ?? true;

        // Additional protection to ensure email is never null
        $data['email'] = $data['email'] ?? '';

        $admin = User::create($data);

        return response()->json([
            'message' => 'ادمین جدید با موفقیت ایجاد شد',
            'admin' => [
                'id' => $admin->id,
                'full_name' => $admin->full_name,
                'phone_number' => $admin->phone_number,
                'email' => $admin->email,
                'permissions' => $admin->permissions,
                'is_active' => $admin->is_active,
                'login_method' => $admin->login_method,
                'created_at' => $admin->created_at,
            ]
        ], 201);
    }

    /**
     * بروزرسانی ادمین
     */
    public function update(Request $request, $id)
    {
        /** @var User $admin */
        $admin = User::where('role', 'admin')->findOrFail($id);

        // جلوگیری از ویرایش سوپر ادمین توسط سایر ادمین‌ها
        /** @var User $currentUser */
        $currentUser = auth('api')->user();
        if ($this->isSuperAdmin($admin) && !$this->isSuperAdmin($currentUser)) {
            return response()->json([
                'message' => 'فقط سوپر ادمین می‌تواند سوپر ادمین دیگر را ویرایش کند'
            ], 403);
        }

        $data = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'phone_number' => [
                'sometimes',
                'string',
                Rule::unique('users')->ignore($admin->id)
            ],
            'email' => [
                'sometimes',
                'email',
                Rule::unique('users')->ignore($admin->id)
            ],
            'permissions' => 'sometimes|array',
            'permissions.*' => 'string|in:' . implode(',', array_keys(User::AVAILABLE_PERMISSIONS)),
            'is_active' => 'sometimes|boolean',
            'login_method' => 'sometimes|in:phone,email'
        ]);

        // جلوگیری از حذف مجوز super_admin توسط غیر سوپر ادمین‌ها
        if (isset($data['permissions']) && $this->isSuperAdmin($admin) && !$this->isSuperAdmin($currentUser)) {
            return response()->json([
                'message' => 'فقط سوپر ادمین می‌تواند مجوزهای سوپر ادمین را تغییر دهد'
            ], 403);
        }

        // Ensure email is never null during update
        if (isset($data['email']) && (is_null($data['email']) || $data['email'] === null)) {
            $data['email'] = '';
        }

        $admin->update($data);

        return response()->json([
            'message' => 'اطلاعات ادمین با موفقیت بروزرسانی شد',
            'admin' => [
                'id' => $admin->id,
                'full_name' => $admin->full_name,
                'phone_number' => $admin->phone_number,
                'email' => $admin->email,
                'permissions' => $admin->permissions,
                'is_active' => $admin->is_active,
                'login_method' => $admin->login_method,
                'is_super_admin' => $this->isSuperAdmin($admin),
            ]
        ]);
    }

    /**
     * حذف ادمین
     */
    public function destroy($id)
    {
        /** @var User $admin */
        $admin = User::where('role', 'admin')->findOrFail($id);
        /** @var User $currentUser */
        $currentUser = auth('api')->user();

        // جلوگیری از حذف خودی
        if ($admin->id === $currentUser->id) {
            return response()->json([
                'message' => 'نمی‌توانید خودتان را حذف کنید'
            ], 422);
        }

        // جلوگیری از حذف سوپر ادمین توسط غیر سوپر ادمین‌ها
        if ($this->isSuperAdmin($admin) && !$this->isSuperAdmin($currentUser)) {
            return response()->json([
                'message' => 'فقط سوپر ادمین می‌تواند سوپر ادمین دیگر را حذف کند'
            ], 403);
        }

        // جلوگیری از حذف آخرین سوپر ادمین
        if ($this->isSuperAdmin($admin)) {
            $superAdminCount = User::where('role', 'admin')
                                  ->whereJsonContains('permissions', 'super_admin')
                                  ->count();

            if ($superAdminCount <= 1) {
                return response()->json([
                    'message' => 'نمی‌توان آخرین سوپر ادمین را حذف کرد'
                ], 422);
            }
        }

        $admin->delete();

        return response()->json([
            'message' => 'ادمین با موفقیت حذف شد'
        ]);
    }

    /**
     * تغییر وضعیت فعال/غیرفعال ادمین
     */
    public function toggleStatus($id)
    {
        $admin = User::where('role', 'admin')->findOrFail($id);
        $currentUser = auth('api')->user();

        // جلوگیری از تغییر وضعیت خودی
        if ($admin->id === $currentUser->id) {
            return response()->json([
                'message' => 'نمی‌توانید وضعیت خودتان را تغییر دهید'
            ], 422);
        }

        // جلوگیری از تغییر وضعیت سوپر ادمین توسط غیر سوپر ادمین‌ها
        if ($this->isSuperAdmin($admin) && !$this->isSuperAdmin($currentUser)) {
            return response()->json([
                'message' => 'فقط سوپر ادمین می‌تواند وضعیت سوپر ادمین دیگر را تغییر دهد'
            ], 403);
        }

        $admin->is_active = !$admin->is_active;
        $admin->save();

        return response()->json([
            'message' => 'وضعیت ادمین با موفقیت تغییر کرد',
            'is_active' => $admin->is_active
        ]);
    }

    /**
     * دریافت لیست مجوزهای موجود
     */
    public function getAvailablePermissions()
    {
        try {
            $currentUser = auth('api')->user();

            if (!$currentUser) {
                Log::warning('Unauthorized access to permissions endpoint - no authenticated user');
                return response()->json([
                    'message' => 'عدم دسترسی - ابتدا وارد شوید'
                ], 401);
            }

            // بررسی اینکه آیا کاربر نمونه User model است
            if (!($currentUser instanceof User)) {
                Log::error('Invalid user type in permissions endpoint', [
                    'user_type' => get_class($currentUser),
                    'user_id' => $currentUser->id ?? 'unknown'
                ]);
                return response()->json([
                    'message' => 'خطای احراز هویت - نوع کاربر نامعتبر'
                ], 500);
            }

            /** @var User $currentUser */

            // بررسی نقش کاربر
            if (!in_array($currentUser->role, ['admin', 'super_admin'])) {
                Log::warning('Non-admin user attempted to access permissions', [
                    'user_id' => $currentUser->id,
                    'role' => $currentUser->role
                ]);
                return response()->json([
                    'message' => 'عدم دسترسی - شما ادمین نیستید'
                ], 403);
            }

            if (!defined('App\\Models\\User::AVAILABLE_PERMISSIONS')) {
                Log::error('AVAILABLE_PERMISSIONS constant not found in User model');
                // مقادیر پیش‌فرض
                return response()->json([
                    'manage_users' => 'مدیریت کاربران',
                    'manage_products' => 'مدیریت محصولات',
                    'manage_orders' => 'مدیریت سفارشات'
                ]);
            }

            $permissions = User::AVAILABLE_PERMISSIONS;

            // بررسی سوپر ادمین بودن
            $isSuperAdmin = $this->isSuperAdmin($currentUser);

            // اگر کاربر سوپر ادمین نیست، مجوز super_admin را نشان نده
            if (!$isSuperAdmin) {
                unset($permissions['super_admin']);
            }

            Log::info('Permissions retrieved successfully', [
                'user_id' => $currentUser->id,
                'is_super_admin' => $isSuperAdmin,
                'permissions_count' => count($permissions)
            ]);

            return response()->json($permissions);
        } catch (\Exception $e) {
            Log::error('Error retrieving permissions', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);

            // مقادیر پیش‌فرض در صورت خطا
            return response()->json([
                'manage_users' => 'مدیریت کاربران',
                'manage_products' => 'مدیریت محصولات',
                'manage_orders' => 'مدیریت سفارشات'
            ]);
        }
    }
}
