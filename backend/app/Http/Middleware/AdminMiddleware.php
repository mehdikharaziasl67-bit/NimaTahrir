<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, ...$permissions): Response
    {
        /** @var User $user */
        $user = auth('api')->user();

        // بررسی وجود کاربر
        if (!$user) {
            return response()->json([
                'message' => 'عدم دسترسی - ابتدا وارد شوید'
            ], 401);
        }

        // بررسی فعال بودن کاربر
        if (!$user->is_active) {
            return response()->json([
                'message' => 'حساب کاربری شما غیرفعال است'
            ], 403);
        }

        // بررسی نقش ادمین (مطابق با memory: سوپر ادمین‌ها هم باید دسترسی داشته باشند)
        if (!in_array($user->role, ['admin', 'super_admin'])) {
            return response()->json([
                'message' => 'عدم دسترسی - شما ادمین نیستید'
            ], 403);
        }

        // اگر مجوزهای خاصی مشخص شده، بررسی آنها
        if (!empty($permissions)) {
            // بررسی سوپر ادمین بودن (مطابق memory)
            if (method_exists($user, 'isSuperAdmin') && $user->isSuperAdmin()) {
                // سوپر ادمین‌ها همه مجوزها را دارند
                return $next($request);
            }

            $userPermissions = json_decode($user->permissions ?? '[]', true);

            foreach ($permissions as $permission) {
                if (!in_array($permission, $userPermissions)) {
                    return response()->json([
                        'message' => 'عدم دسترسی - مجوز کافی ندارید',
                        'required_permission' => $permission
                    ], 403);
                }
            }
        }

        return $next($request);
    }
}
