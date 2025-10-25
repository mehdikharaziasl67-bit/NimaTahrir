<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Helpers\SmsHelper;

class SmsService
{
    public function sendVerificationCode($phone, $code){
        try {
            // First, try to send using the pattern SMS
            $url = config('services.melipayamak.shared_url');
            $code_pat = config('services.melipayamak.code_pat');

            if ($url && $code_pat) {
                $response = Http::post($url, [
                    'bodyId'=> $code_pat,
                    'to' => $phone,
                    'args' => [ strval($code) ],
                ]);

                if ($response->successful()) {
                    $result = $response->json();
                    if (isset($result['result']) && $result['result'] != null) {
                        return true;
                    }
                }
            }
        } catch (\Exception $e) {
            // Log the error but continue to fallback
            \Log::error('خطا در ارسال پیامک: ' . $e->getMessage());
        }

        // Fallback to simple SMS if pattern fails
        try {
            $username = config('services.melipayamak.username');
            $password = config('services.melipayamak.password');
            $from = config('services.melipayamak.from');

            if ($username && $password && $from) {
                $message = "کد تایید شما: $code";
                $response = Http::asForm()->post('https://api.payamak-panel.com/post/send.asmx/SendSimpleSMS', [
                    'username' => $username,
                    'password' => $password,
                    'to' => $phone,
                    'from' => $from,
                    'text' => $message,
                    'isflash' => false,
                ]);

                // If we get a positive number, it means success
                if (is_numeric($response->body()) && $response->body() > 0) {
                    return true;
                }
            }
        } catch (\Exception $e) {
            \Log::error('Simple SMS failed: ' . $e->getMessage());
        }

        // Final fallback to the old SmsHelper
        try {
            $result = SmsHelper::sendOtp($phone, $code);
            if (is_numeric($result) && $result > 0) {
                return true;
            }
        } catch (\Exception $e) {
            \Log::error('SmsHelper failed: ' . $e->getMessage());
        }

        
    }
    // public function sendVerificationCode($phone, $code)
    // {
    //     $url = config('services.melipayamak.shared_url');
    //     $code_pat=config('services.melipayamak.code_pat');
    //     $response = Http::post($url, [
    //         'bodyId'=> $code_pat,
    //         'to' => $phone,
    //         'args' => [ strval($code) ],
    //     ]);

    //     if ($response->successful()) {
    //         return true;
    //     }

    //     throw new \Exception('خطا در ارسال پیامک: ' . $response->body());
    // }
    /**
     * ارسال پیامک عمومی
     */
    // public function sendMessage($phone, $message)
    // {
    //     try {
    //         $url = config('services.melipayamak.send_url');
    //         $username = config('services.melipayamak.username');
    //         $password = config('services.melipayamak.password');
    //         $from = config('services.melipayamak.from');

    //         if ($url && $username && $password && $from) {
    //             $response = Http::post($url, [
    //                 'username' => $username,
    //                 'password' => $password,
    //                 'to' => $phone,
    //                 'from' => $from,
    //                 'text' => $message,
    //                 'isflash' => false
    //             ]);

    //             if ($response->successful()) {
    //                 $result = $response->json();
    //                 if (isset($result['RetStatus']) && $result['RetStatus'] == 1) {
    //                     return true;
    //                 }
    //             }
    //         }
    //     } catch (\Exception $e) {
    //         \Log::error('Primary SMS sending method failed: ' . $e->getMessage());
    //     }

    //     // Fallback to simple SMS if the primary method fails
    //     try {
    //         $username = config('services.melipayamak.username');
    //         $password = config('services.melipayamak.password');
    //         $from = config('services.melipayamak.from');

    //         if ($username && $password && $from) {
    //             $simpleResponse = Http::asForm()->post('https://api.payamak-panel.com/post/send.asmx/SendSimpleSMS', [
    //                 'username' => $username,
    //                 'password' => $password,
    //                 'to' => $phone,
    //                 'from' => $from,
    //                 'text' => $message,
    //                 'isflash' => false,
    //             ]);

    //             // If we get a positive number, it means success
    //             if (is_numeric($simpleResponse->body()) && $simpleResponse->body() > 0) {
    //                 return true;
    //             }
    //         }
    //     } catch (\Exception $e) {
    //         \Log::error('Fallback SMS sending method failed: ' . $e->getMessage());
    //     }

    //     throw new \Exception('خطا در ارتباط با سرویس پیامک: هیچ روش ارسال پیامکی موفق نشد');
    // }
}
