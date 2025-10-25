<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Exceptions\TokenExpiredException;
use Tymon\JWTAuth\Exceptions\TokenInvalidException;

class JwtMiddleware
{
    public function handle(Request $request, Closure $next)
{
    try {
        // اول بررسی هدر Authorization
        $token = $request->bearerToken(); // این متد خودش هدر Authorization را بررسی می‌کند

        // اگر نبود، از کوکی بخوان
        if (!$token) {
            $token = $request->cookie('access_token');
        }

        if (!$token) {
            return response()->json(['message' => 'توکن یافت نشد'], 401);
        }

        $user = JWTAuth::setToken($token)->authenticate();

        if (!$user) {
            return response()->json(['message' => 'کاربر یافت نشد'], 404);
        }
    } catch (TokenExpiredException $e) {
        return response()->json(['message' => 'توکن منقضی شده'], 401);
    } catch (TokenInvalidException $e) {
        return response()->json(['message' => 'توکن نامعتبر است'], 401);
    } catch (JWTException $e) {
        return response()->json(['message' => 'توکن یافت نشد'], 401);
    }

    $request->setUserResolver(function () use ($user) {
        return $user;
    });

    return $next($request);
}


}
