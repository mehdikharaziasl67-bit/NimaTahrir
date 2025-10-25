<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SuperAdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = auth('api')->user();

        // بررسی وجود کاربر
        if (!$user) {
            return response()->json([
                'message' => 'عدم دسترسی - ابتدا وارد شوید'
            ], 401);
        }

        // بررسی نقش سوپر ادمین
        if ($user->role !== 'admin') {
            return response()->json([
                'message' => 'عدم دسترسی - شما ادمین نیستید'
            ], 403);
        }

        // بررسی سوپر ادمین بودن (اولین ادمین یا آنهایی که مجوز super_admin دارند)
        $userPermissions = json_decode($user->permissions ?? '[]', true);
        $isSuperAdmin = in_array('super_admin', $userPermissions) ||
                       ($user->id === 1) || // فرض می‌کنیم اولین یوزر سوپر ادمین است
                       (json_decode($user->permissions ?? '[]', true) === [] && $user->role === 'admin'); // ادمین بدون محدودیت

        if (!$isSuperAdmin) {
            return response()->json([
                'message' => 'عدم دسترسی - فقط سوپر ادمین می‌تواند این عمل را انجام دهد'
            ], 403);
        }

        return $next($request);
    }
}
