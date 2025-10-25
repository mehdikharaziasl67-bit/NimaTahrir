<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\User_Otps;
use App\Models\RefreshToken;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use App\Services\SmsService;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;


class OtpController extends Controller
{
    public function checkPhone(Request $request)
    {
        try {
            // اعتبارسنجی ورودی
            $request->validate([
                'phone' => [
                    'required',
                    'string',
                    'regex:/^09\d{9}$/',
                    'min:11',
                    'max:11'
                ]
            ], [
                'phone.required' => 'شماره تلفن الزامی است.',
                'phone.regex' => 'شماره تلفن باید با 09 شروع شده و 11 رقم باشد.',
                'phone.min' => 'شماره تلفن باید 11 رقم باشد.',
                'phone.max' => 'شماره تلفن باید 11 رقم باشد.'
            ]);

            $phone = $request->phone;

            // بررسی وجود کاربر با این شماره تلفن
            $userExists = User::where('phone_number', $phone)->exists();

            // لاگ برای دیباگ (در محیط توسعه)
            if (config('app.debug')) {
                \Log::info('Phone check request', [
                    'phone' => $phone,
                    'exists' => $userExists
                ]);
            }

            return response()->json([
                'exists' => $userExists,
                'message' => $userExists ? 'کاربر موجود است.' : 'کاربر جدید است.'
            ], 200);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'exists' => false,
                'message' => 'داده‌های ورودی نامعتبر است.',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            // لاگ خطا
            \Log::error('Error in checkPhone method', [
                'error' => $e->getMessage(),
                'phone' => $request->phone ?? 'N/A'
            ]);

            return response()->json([
                'exists' => false,
                'message' => 'خطایی در سرور رخ داد. لطفاً دوباره تلاش کنید.'
            ], 500);
        }
    }

    public function sendOtp(Request $request, SmsService $SmsService){
        $phone = $request->input('phone');

        $request->validate([
            'phone' => ['required', 'regex:/^09\d{9}$/']
        ]);

        $cacheKey = 'otp_sent_at:' . $phone;

        // چک کردن زمان آخرین ارسال OTP از کش Redis
        if (Cache::has($cacheKey)) {
            return response()->json([
                'status' => false,
                'message' => 'لطفا کمی صبر کنید و دوباره تلاش کنید.'
            ], 429); // کد 429 یعنی Too Many Requests
        }

        // تولید کد تصادفی 6 رقمی
        $code = rand(100000, 999999);

        // ذخیره کد OTP در دیتابیس
        User_Otps::updateOrCreate(
            ['phone_number' => $phone],
            [
                'otp_code' => $code,
                'expires_at' => now()->addMinutes(2),
                'used' => false
            ]
        );

        // ذخیره OTP در کش Redis با زمان انقضا 2 دقیقه
        Cache::put('otp:' . $phone, $code, now()->addMinutes(2));

        // ذخیره زمان ارسال آخرین OTP در کش Redis با زمان انقضا 2 دقیقه (برای محدود کردن ارسال)
        Cache::put($cacheKey, now(), now()->addMinute(2));

        // ارسال پیامک
        $result = $SmsService->sendVerificationCode($phone, $code);

        return response()->json([
            'status' => true,
            'message' => 'کد تایید ارسال شد'
        ]);
    }

    public function verifyOtp(Request $request){
        // اعتبارسنجی ورودی
        $request->validate([
            'phone' => ['required', 'regex:/^09\d{9}$/'],
            'code' => ['required', 'size:6'],
        ]);

        // اول تلاش کن کد را از کش Redis بگیری (بجای دیتابیس)
        $cacheKey = 'otp:' . $request->phone;
        $cacheKey_otp='otp_sent_at:' . $request->phone;
        $cachedOtp = Cache::get($cacheKey);

        if (!$cachedOtp || $cachedOtp != $request->code) {
            return response()->json([
                'status' => false,
                'message' => 'کد وارد شده نادرست یا منقضی است'
            ], 422);
        }

        // جستجوی کاربر بر اساس شماره تلفن
        $user = User::where('phone_number', $request->phone)->first();

        if (!$user) {
            // اگر کاربر وجود ندارد، احتمالاً باید ثبت‌نام کند
            return response()->json([
                'status' => true,
                'redirect' => 'register'
            ]);
        }

        // اگر کاربر هنوز تایید نشده است، وضعیت را تغییر بده
        if (!$user->is_verified) {
            $user->is_verified = true;
            $user->save();
        }

        // پاک کردن کش Redis برای این شماره (کد OTP)
        Cache::forget($cacheKey);
        Cache::forget($cacheKey_otp);
        // ایجاد توکن JWT برای کاربر
        // تنظیم TTL موقت برای access token (دقیقا دقیقه)
        $accessTokenTTL = 35; // دقیقه
        Auth::factory()->setTTL($accessTokenTTL);
        // تولید JWT (access token)

        $token =JWTAuth::fromUser($user);

        // ذخیره توکن در فیلد api_token جدول users
        $user->api_token = $token;
        $user->save();

        // تولید refresh token امن
        $refreshPlain = Str::random(80); // مقدار خامی که توی کوکی میفرستیم
        $refreshHash = Hash::make($refreshPlain);

        // ذخیره هش در جدول refresh_tokens
        $refresh = RefreshToken::create([
            'user_id' => $user->id,
            'token_hash' => $refreshHash,
            'expires_at' => now()->addDays(7),
        ]);
        // ایجاد کوکی برای نگهداری توکن (تنظیمات امنیتی)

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

        // میتونی هش CSRF را در DB یا cache ذخیره کنی یا آن‌را به عنوان double-submit نگهداری کنی.

        // پاسخ موفق با ارسال کوکی
        // return response
        return response()->json([
            'message' => 'Authenticated',
            'status' => true,
            'redirect' => 'home',
            'user' => $user,
            'access_token' => $token,
            ])
            ->withCookie($accessCookie)
            ->withCookie($refreshCookie)
            ->withCookie($csrfCookie);
    }


    // public function verifyOtp(Request $request){
    //     // اعتبارسنجی ورودی
    //     $request->validate([
    //         'phone' => ['required', 'regex:/^09\d{9}$/'],
    //         'code' => ['required', 'size:6'],
    //     ]);

    //     // اول تلاش کن کد را از کش Redis بگیری (بجای دیتابیس)
    //     $cacheKey = 'otp:' . $request->phone;
    //     $cacheKey_otp='otp_sent_at:' . $request->phone;
    //     $cachedOtp = Cache::get($cacheKey);

    //     if (!$cachedOtp || $cachedOtp != $request->code) {
    //         return response()->json([
    //             'status' => false,
    //             'message' => 'کد وارد شده نادرست یا منقضی است'
    //         ], 422);
    //     }

    //     // جستجوی کاربر بر اساس شماره تلفن
    //     $user = User::where('phone_number', $request->phone)->first();

    //     if (!$user) {
    //         // اگر کاربر وجود ندارد، احتمالاً باید ثبت‌نام کند
    //         return response()->json([
    //             'status' => true,
    //             'redirect' => 'register'
    //         ]);
    //     }

    //     // اگر کاربر هنوز تایید نشده است، وضعیت را تغییر بده
    //     if (!$user->is_verified) {
    //         $user->is_verified = true;
    //         $user->save();
    //     }

    //     // پاک کردن کش Redis برای این شماره (کد OTP)
    //     Cache::forget($cacheKey);
    //     Cache::forget($cacheKey_otp);
    //     // ایجاد توکن JWT برای کاربر
    //     // تنظیم TTL موقت برای access token (دقیقا دقیقه)
    //     $accessTokenTTL = 35; // دقیقه
    //     Auth::factory()->setTTL($accessTokenTTL);
    //     // تولید JWT (access token)

    //     $token =JWTAuth::fromUser($user);

    //     // ذخیره توکن در فیلد api_token جدول users
    //     $user->api_token = $token;
    //     $user->save();

    //     // تولید refresh token امن
    //     $refreshPlain = Str::random(80); // مقدار خامی که توی کوکی میفرستیم
    //     $refreshHash = Hash::make($refreshPlain);

    //     // ذخیره هش در جدول refresh_tokens
    //     $refresh = RefreshToken::create([
    //         'user_id' => $user->id,
    //         'token_hash' => $refreshHash,
    //         'expires_at' => now()->addDays(7),
    //     ]);
    //     // ایجاد کوکی برای نگهداری توکن (تنظیمات امنیتی)

    //     $accessCookie = cookie(
    //         'access_token',
    //         $token,
    //         $accessTokenTTL, // دقیقه
    //         '/',
    //         null,
    //         false, // secure -> true در prod
    //         true,  // httpOnly
    //         false,
    //         env('COOKIE_SAME_SITE', 'lax')
    //     );

    //     $refreshCookie = cookie(
    //         'refresh_token',
    //         $refreshPlain,
    //         60 * 24 * 7, // دقیقه = 7 روز
    //         '/',
    //         null,
    //         false,
    //         true,
    //         false,
    //         env('COOKIE_SAME_SITE', 'lax')
    //     );

    //     // Optional: set a non-HttpOnly CSRF cookie for double-submit (if میخوای CSRF protection داشته باشی)
    //     $csrf = Str::random(40);
    //     $csrfCookie = cookie('XSRF-TOKEN', $csrf, 60, '/', null, false, false, false, env('COOKIE_SAME_SITE', 'lax'));

    //     // میتونی هش CSRF را در DB یا cache ذخیره کنی یا آن‌را به عنوان double-submit نگهداری کنی.

    //     // پاسخ موفق با ارسال کوکی
    //     // return response
    //     return response()->json([
    //         'message' => 'Authenticated',
    //         'status' => true,
    //         'redirect' => 'home',
    //         'user' => $user,
    //         'access_token' => $token,
    //         ])
    //         ->withCookie($accessCookie)
    //         ->withCookie($refreshCookie)
    //         ->withCookie($csrfCookie);
    // }
}
