<?php
namespace App\Helpers;

use Illuminate\Support\Facades\Http;

class SmsHelper
{
    public static function sendOtp($to, $code)
    {
        $response = Http::asForm()->post('https://api.payamak-panel.com/post/send.asmx/SendSimpleSMS', [
            'username' => env('MELIPAYAMAK_USERNAME'),
            'password' => env('MELIPAYAMAK_PASSWORD'),
            'to' => $to,
            'from' => env('MELIPAYAMAK_FROM'),
            'text' => "کد تایید شما: $code",
            'isflash' => false,
        ]);

        return $response->body(); // عدد مثبت = موفق
    }
}
