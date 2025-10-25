<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;
use App\Models\RefreshToken;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function login(Request $request){
        $credentials = $request->only('email', 'password');

        if (! $token = Auth::attempt($credentials)) {
            return response()->json(['error' => 'اطلاعات ورود اشتباه است'], 401);
        }

        // کوکی JWT
        $cookie = cookie(
            'jwt_token',    // نام کوکی
            $token,         // مقدار توکن
            60 * 24,        // مدت زمان کوکی به دقیقه (اینجا 1 روز)
            '/',            // مسیر کوکی
            null,           // دامین (null یعنی دامنه فعلی)
            false,          // secure (برای https در محیط واقعی true باشه)
            true,           // httpOnly (غیر قابل دسترسی توسط جاوااسکریپت)
            false,          // raw
            'Strict'        // sameSite (برای جلوگیری از CSRF)
        );

        return response()
            ->json(['message' => 'ورود موفق'])
            ->cookie($cookie);
    }


    // مرحله 2: بررسی OTP و صدور توکن‌ها
    public function verifyOtp(Request $request){
        $request->validate([
            'phone' => 'required|string',
            'otp' => 'required|digits:6'
        ]);

        $cached = cache()->get('otp_'.$request->phone);
        if (!$cached || (string)$cached !== (string)$request->otp) {
            return response()->json(['message' => 'Invalid OTP'], 401);
        }

        // پاک کردن OTP بعد از استفاده
        cache()->forget('otp_'.$request->phone);

        // پیدا کردن یا ساخت کاربر
        $user = User::firstOrCreate(
            ['phone' => $request->phone],
            ['name' => 'کاربر', 'email' => '', 'password' => bcrypt(Str::random(16))] // Ensure email is never null
        );

        // تنظیم TTL موقت برای access token (دقیقا دقیقه)
        $accessTokenTTL = 15; // دقیقه
        Auth::factory()->setTTL($accessTokenTTL);
        // تولید JWT (access token)
        //$token = auth()->login($user); // یا JWTAuth::fromUser($user)
        $token =JWTAuth::fromUser($user);
        // تولید refresh token امن
        $refreshPlain = Str::random(80); // مقدار خامی که توی کوکی میفرستیم
        $refreshHash = Hash::make($refreshPlain);

        // ذخیره هش در جدول refresh_tokens
        $refresh = RefreshToken::create([
            'user_id' => $user->id,
            'token_hash' => $refreshHash,
            'expires_at' => now()->addDays(7),
        ]);

        // ست کردن کوکی‌ها (HttpOnly)
        $accessCookie = cookie(
            'access_token',
            $token,
            $accessTokenTTL, // دقیقه
            '/',
            null,
            false, // secure -> true در prod
            true,  // httpOnly
            false,
            env('COOKIE_SAME_SITE', 'lax')
        );

        $refreshCookie = cookie(
            'refresh_token',
            $refreshPlain,
            60 * 24 * 7, // دقیقه = 7 روز
            '/',
            null,
            false,
            true,
            false,
            env('COOKIE_SAME_SITE', 'lax')
        );

        // Optional: set a non-HttpOnly CSRF cookie for double-submit (if میخوای CSRF protection داشته باشی)
        $csrf = Str::random(40);
        $csrfCookie = cookie('XSRF-TOKEN', $csrf, 60, '/', null, false, false, false, env('COOKIE_SAME_SITE', 'lax'));

        // return response
        return response()->json(['message' => 'Authenticated'])
            ->withCookie($accessCookie)
            ->withCookie($refreshCookie)
            ->withCookie($csrfCookie);
    }
    public function refresh()
    {
        try {
            $newToken = JWTAuth::parseToken()->refresh();

            return response()->json([
                'accessToken' => $newToken,
                'token_type' => 'bearer',
                'expires_in' => JWTAuth::factory()->getTTL() * 60 // استفاده صحیح از JWTAuth factory
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Token refresh failed',
                'message' => $e->getMessage()
            ], 401);
        }
    }



    public function logout(Request $request)
    {
        // revoke refresh tokens of user
        $user = Auth::user();
        if ($user) {
            RefreshToken::where('user_id', $user->id)->update(['revoked' => true]);
            Auth::logout();
        }

        // forget cookies
        $forgetAccess = \Cookie::forget('access_token');
        $forgetRefresh = \Cookie::forget('refresh_token');

        return response()->json(['message' => 'Logged out'])
            ->withCookie($forgetAccess)
            ->withCookie($forgetRefresh);
    }

    public function me()
    {
        $user = Auth::user();
        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'phone' => $user->phone,
        ]);
    }



    // ثبت نام کاربر و بازگشت توکن JWT
    public function register(Request $request)
    {
        $request->validate([
            'phone_number' => 'required|digits:11',
            'email' => 'nullable|email',  // Make email nullable
            'full_name' => 'required',
            'profile_image' => 'nullable|image|max:2048',
        ]);

        // بررسی کاربر تکراری
        $existingUser = User::where('phone_number', $request->phone_number)->first();
        if ($existingUser) {
            return response()->json([
                'message' => 'کاربری با این شماره قبلاً ثبت شده است.',
                'user' => $existingUser,
            ], 409);
        }

        $profileImagePath = null;

        if ($request->hasFile('profile_image')) {
            $file = $request->file('profile_image');

            $originalExtension = $file->getClientOriginalExtension(); // پسوند فایل

            $fileName = time() . '.' . $originalExtension;  // مثلا 1691131830.jpg
            $file->storeAs('profiles', $fileName, 'public');
            $profileImagePath =  $fileName;
        }

        // Handle email field to prevent NULL insertion
        $email = $request->email ?? '';

        $user = User::create([
            'phone_number' => $request->phone_number,
            'email' => $email,  // Use the handled email value
            'full_name' => $request->full_name,
            'profile_image' => $profileImagePath,
        ]);

        $token = JWTAuth::fromUser($user);

        return response()->json([
            'message' => 'ثبت‌نام با موفقیت انجام شد',
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function completeProfile(Request $request)
    {
        $request->validate([
            'address' => 'required|string|max:255',
            'postal_code' => 'required|string|max:20',
        ]);

        $user = $request->user();

        $user->update([
            'address' => $request->address,
            'postal_code' => $request->postal_code,
        ]);

        return response()->json([
            'message' => 'اطلاعات تکمیلی با موفقیت ثبت شد.',
            'user' => $user,
        ]);
    }




}
