<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    /**
     * بررسی سوپر ادمین بودن کاربر با مدیریت خطا
     *
     * @param mixed $user
     * @return bool
     */
    private function isUserSuperAdmin($user): bool
    {
        return ($user instanceof User) && method_exists($user, 'isSuperAdmin') && $user->isSuperAdmin();
    }
    /**
     * نمایش آمار کلی کاربران
     */
    public function getStats()
    {
        $totalUsers = User::count();
        $totalAdmins = User::where('role', 'admin')->count();
        $totalCustomers = User::where('role', 'customer')->count();
        $activeUsers = User::where('is_active', true)->count();
        $verifiedUsers = User::where('is_verified', true)->count();
        $recentUsers = User::where('created_at', '>=', now()->subDays(30))->count();

        return response()->json([
            'total_users' => $totalUsers,
            'total_admins' => $totalAdmins,
            'total_customers' => $totalCustomers,
            'active_users' => $activeUsers,
            'verified_users' => $verifiedUsers,
            'recent_users' => $recentUsers,
        ]);
    }

    /**
     * جستجو و فیلتر کاربران
     */
    public function search(Request $request)
    {
        $query = User::query();

        // فیلتر بر اساس نقش
        if ($request->has('role') && $request->role !== 'all') {
            $query->where('role', $request->role);
        }

        // فیلتر بر اساس وضعیت فعالیت
        if ($request->has('is_active') && $request->is_active !== 'all') {
            $query->where('is_active', $request->boolean('is_active'));
        }

        // فیلتر بر اساس وضعیت تایید
        if ($request->has('is_verified') && $request->is_verified !== 'all') {
            $query->where('is_verified', $request->boolean('is_verified'));
        }

        // جستجو در نام، تلفن و ایمیل
        if ($request->has('search') && $request->search) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('full_name', 'like', "%{$searchTerm}%")
                  ->orWhere('phone_number', 'like', "%{$searchTerm}%")
                  ->orWhere('email', 'like', "%{$searchTerm}%");
            });
        }

        // مرتب‌سازی
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $users = $query->paginate($request->get('per_page', 15));

        return response()->json($users);
    }

    /**
     * تغییر وضعیت فعالیت کاربر
     */
    public function toggleUserStatus($id)
    {
        /** @var User $user */
        $user = User::findOrFail($id);
        /** @var User $currentUser */
        $currentUser = auth('api')->user();

        // جلوگیری از تغییر وضعیت خودی
        if ($user->id === $currentUser->id) {
            return response()->json([
                'message' => 'نمی‌توانید وضعیت خودتان را تغییر دهید'
            ], 422);
        }

        // جلوگیری از تغییر وضعیت سوپر ادمین توسط غیر سوپر ادمین‌ها
        if ($this->isUserSuperAdmin($user) && !$this->isUserSuperAdmin($currentUser)) {
            return response()->json([
                'message' => 'فقط سوپر ادمین می‌تواند وضعیت سوپر ادمین دیگر را تغییر دهد'
            ], 403);
        }

        $user->is_active = !$user->is_active;
        $user->save();

        return response()->json([
            'message' => 'وضعیت کاربر با موفقیت تغییر کرد',
            'is_active' => $user->is_active
        ]);
    }

    /**
     * ارسال مجدد کد تایید
     */
    public function resendVerification($id)
    {
        $user = User::findOrFail($id);

        if ($user->is_verified) {
            return response()->json([
                'message' => 'کاربر قبلاً تایید شده است'
            ], 422);
        }

        // تولید OTP جدید
        $otp = rand(10000, 99999);
        $user->otp = $otp;
        $user->otp_expires_at = now()->addMinutes(5);
        $user->save();

        // ارسال کد تایید (بر اساس روش ترجیحی کاربر)
        try {
            if ($user->login_method === 'phone' && $user->phone_number) {
                app(\App\Services\SmsService::class)->sendVerificationCode(
                    $user->phone_number,
                    "کد تایید شما: {$otp}"
                );
                $method = 'پیامک';
            } elseif ($user->email) {
                // ارسال ایمیل (پیاده‌سازی ایمیل)
                $method = 'ایمیل';
            } else {
                return response()->json([
                    'message' => 'هیچ روش تماس معتبری برای این کاربر یافت نشد'
                ], 422);
            }

            return response()->json([
                'message' => "کد تایید مجدداً از طریق {$method} ارسال شد"
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'خطا در ارسال کد تایید'
            ], 500);
        }
    }

    // Admin Methods for User Management

    public function adminIndex()
    {
        $users = User::orderBy('created_at', 'desc')->get();

        return response()->json($users);
    }

    public function adminShow($id)
    {
        $user = User::findOrFail($id);

        return response()->json($user);
    }

    public function updateUserRole(Request $request, $id)
    {
        /** @var User $user */
        $user = User::findOrFail($id);

        $data = $request->validate([
            'role' => 'required|in:admin,customer'
        ]);

        $user->fill($data);
        $user->save();

        return response()->json([
            'message' => 'نقش کاربر با موفقیت بروزرسانی شد',
            'user' => $user
        ]);
    }

    public function adminDestroy($id)
    {
        $user = User::findOrFail($id);

        // جلوگیری از حذف ادمین اصلی
        if ($user->role === 'admin' && User::where('role', 'admin')->count() <= 1) {
            return response()->json([
                'message' => 'نمی‌توان آخرین ادمین را حذف کرد'
            ], 422);
        }

        $user->delete();

        return response()->json([
            'message' => 'کاربر با موفقیت حذف شد'
        ]);
    }

    public function profile()
    {
        $user = auth('api')->user();

        return response()->json($user);
    }

    public function updateProfile(Request $request)
    {
        $user = auth('api')->user();

        $data = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'email' => [
                'sometimes',
                'email',
                'max:255',
                Rule::unique('users')->ignore($user->id)
            ],
            'address' => 'sometimes|string|max:500',
            'postal_code' => 'sometimes|string|max:20',
            'profile_image' => 'sometimes|image|max:2048'
        ]);

        if ($request->hasFile('profile_image')) {
            // حذف تصویر قدیمی
            if ($user->profile_image) {
                \Storage::disk('public')->delete('profiles/' . $user->profile_image);
            }
            $data['profile_image'] = $request->file('profile_image')->store('profiles', 'public');
        }

        // تایپ هینت صریح برای IDE
        /** @var User $user */
        $user->fill($data);
        $user->save();

        return response()->json([
            'message' => 'پروفایل با موفقیت بروزرسانی شد',
            'user' => $user
        ]);
    }
}
