<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\SmsService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Tymon\JWTAuth\Facades\JWTAuth;

class OtpAdminController extends Controller
{
    protected $smsService;

    public function __construct(SmsService $smsService)
    {
        $this->smsService = $smsService;
    }

    /**
     * ارسال OTP برای ورود ادمین
     */
    public function sendOtp(Request $request)
    {
        $data = $request->validate([
            'login_method' => 'required|in:phone,email',
            'phone_number' => 'required_if:login_method,phone|string',
            'email' => 'required_if:login_method,email|email'
        ]);

        // پیدا کردن ادمین بر اساس روش ورود
        if ($data['login_method'] === 'phone') {
            $admin = User::where('phone_number', $data['phone_number'])
                        ->whereIn('role', ['admin', 'super_admin'])
                        ->first();
        } else {
            $admin = User::where('email', $data['email'])
                        ->whereIn('role', ['admin', 'super_admin'])
                        ->first();
        }

        if (!$admin) {
            throw ValidationException::withMessages([
                'credentials' => 'حساب ادمین با این اطلاعات یافت نشد'
            ]);
        }

        if (!$admin->is_active) {
            throw ValidationException::withMessages([
                'account' => 'حساب کاربری شما غیرفعال است'
            ]);
        }

        // تولید OTP
        $otp = rand(10000, 99999);
        $admin->otp = $otp;
        $admin->otp_expires_at = now()->addMinutes(2);
        $admin->save();

        try {
            if ($data['login_method'] === 'phone') {
                // برای تست، SMS را غیرفعال می‌کنیم و فقط OTP را در دیتابیس ذخیره می‌کنیم
                $message = "کد تایید ورود ادمین شما: {$otp}\nاین کد تا 2 دقیقه معتبر است.";
                $this->smsService->sendVerificationCode($admin->phone_number, $message);

                return response()->json([
                    'message' => 'کد تایید به شماره تلفن شما ارسال شد',
                    'method' => 'sms',
                    'contact' => substr($admin->phone_number, 0, 4) . '***' . substr($admin->phone_number, -2),
                    'otp' => $otp // برای تست، OTP را در پاسخ برمی‌گردانیم
                ]);
            } else {
                // ارسال ایمیل
                $this->sendOtpEmail($admin, $otp);

                return response()->json([
                    'message' => 'کد تایید به ایمیل شما ارسال شد',
                    'method' => 'email',
                    'contact' => substr($admin->email, 0, 3) . '***@' . explode('@', $admin->email)[1],
                    'otp' => $otp // برای تست، OTP را در پاسخ برمی‌گردانیم
                ]);
            }
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * تایید OTP و ورود ادمین
     */
    public function verifyOtp(Request $request)
    {
        $data = $request->validate([
            'login_method' => 'required|in:phone,email',
            'phone_number' => 'required_if:login_method,phone|string',
            'email' => 'required_if:login_method,email|email',
            'otp' => 'required|string|size:5'
        ]);

        // پیدا کردن ادمین
        if ($data['login_method'] === 'phone') {
            $admin = User::where('phone_number', $data['phone_number'])
                        ->whereIn('role', ['admin', 'super_admin'])
                        ->first();
        } else {
            $admin = User::where('email', $data['email'])
                        ->whereIn('role', ['admin', 'super_admin'])
                        ->first();
        }

        if (!$admin) {
            throw ValidationException::withMessages([
                'credentials' => 'حساب ادمین یافت نشد'
            ]);
        }

        if (!$admin->is_active) {
            throw ValidationException::withMessages([
                'account' => 'حساب کاربری شما غیرفعال است'
            ]);
        }

        // بررسی OTP
        if (!$admin->otp || $admin->otp !== $data['otp']) {
            throw ValidationException::withMessages([
                'otp' => 'کد تایید نادرست است'
            ]);
        }

        if ($admin->otp_expires_at < now()) {
            throw ValidationException::withMessages([
                'otp' => 'کد تایید منقضی شده است'
            ]);
        }

        // پاک کردن OTP و بروزرسانی آخرین ورود
        $admin->otp = null;
        $admin->otp_expires_at = null;
        $admin->last_login_at = now();
        $admin->save();

        // تولید توکن JWT
        $token = JWTAuth::fromUser($admin);

        return response()->json([
            'message' => 'ورود موفقیت‌آمیز',
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => JWTAuth::factory()->getTTL() * 60, // استفاده صحیح از JWTAuth factory
            'admin' => [
                'id' => $admin->id,
                'full_name' => $admin->full_name,
                'phone_number' => $admin->phone_number,
                'email' => $admin->email,
                'role' => $admin->role,
                'permissions' => $admin->permissions,
                'is_super_admin' => $admin->role === 'super_admin',
                'last_login_at' => $admin->last_login_at
            ]
        ])->cookie('access_token', $token, config('jwt.ttl'), '/', null, false, true);
    }

    /**
     * بررسی وجود ادمین
     */
    public function checkAdmin(Request $request)
    {
        $data = $request->validate([
            'login_method' => 'required|in:phone,email',
            'phone_number' => 'required_if:login_method,phone|string',
            'email' => 'required_if:login_method,email|email'
        ]);

        if ($data['login_method'] === 'phone') {
            $exists = User::where('phone_number', $data['phone_number'])
                         ->whereIn('role', ['admin', 'super_admin'])
                         ->where('is_active', true)
                         ->exists();
        } else {
            $exists = User::where('email', $data['email'])
                         ->whereIn('role', ['admin', 'super_admin'])
                         ->where('is_active', true)
                         ->exists();
        }

        return response()->json([
            'exists' => $exists,
            'message' => $exists ? 'حساب ادمین یافت شد' : 'حساب ادمین یافت نشد'
        ]);
    }

    /**
     * ارسال ایمیل OTP
     */
    private function sendOtpEmail(User $admin, string $otp)
    {
        $subject = 'کد تایید ورود ادمین';
        $message = "
            <div dir='rtl' style='font-family: Tahoma, Arial; text-align: center;'>
                <h2>کد تایید ورود به پنل مدیریت</h2>
                <p>سلام {$admin->full_name} عزیز،</p>
                <p>کد تایید ورود شما:</p>
                <h1 style='color: #4F46E5; font-size: 32px; letter-spacing: 5px;'>{$otp}</h1>
                <p>این کد تا 5 دقیقه معتبر است.</p>
                <p style='color: #666; font-size: 12px;'>اگر شما این درخواست را نکرده‌اید، این ایمیل را نادیده بگیرید.</p>
            </div>
        ";

        Mail::html($message, function ($mail) use ($admin, $subject) {
            $mail->to($admin->email, $admin->full_name)
                 ->subject($subject);
        });
    }

    /**
     * خروج ادمین
     */
    public function logout()
    {
        auth('api')->logout();

        return response()->json([
            'message' => 'با موفقیت خارج شدید'
        ])->cookie('access_token', '', -1);
    }
}
