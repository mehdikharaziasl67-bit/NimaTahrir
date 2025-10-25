<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Masoudi\Melipayamak\Notifications\MelipayamakNotification;
use Masoudi\Melipayamak\MeliPayamak;

class VerificationCodeNotification extends MelipayamakNotification
{
    use Queueable;

    private $verificationCode;

    public function __construct($code)
    {
        $this->verificationCode = $code;
    }

    public function toSMS(mixed $notifiable, MeliPayamak $meliPayamak)
    {
        // Try to use the pattern SMS first
        $patternCode = config('services.melipayamak.code_pat');
        if ($patternCode) {
            return $meliPayamak->sendPatternSms(
                $notifiable->phone, // یا ->phone اگر فیلد اصلی شما phone هست
                $patternCode, // استفاده از کد پترن از کانفیگ
                [$this->verificationCode]
            );
        }

        // Fallback to using the SmsService directly for simple SMS
        // This will use the same logic as our SmsService class
        return app(\App\Services\SmsService::class)->sendMessage(
            $notifiable->phone,
            "کد تایید شما: {$this->verificationCode}"
        );
    }
}
