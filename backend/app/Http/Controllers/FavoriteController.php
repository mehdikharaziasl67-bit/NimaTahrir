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


class FavoriteController extends Controller
{
    // اضافه کردن محصول به علاقه‌مندی
    public function add(Request $request,$productId)
    {
        $user = $request->user();
        $user->favorites()->syncWithoutDetaching([$productId]);

        return response()->json(['message' => 'محصول به علاقه‌مندی‌ها اضافه شد']);
    }

    // حذف محصول از علاقه‌مندی
    public function remove(Request $request,$productId)
    {
        $user = $request->user();
        $user->favorites()->detach($productId);

        return response()->json(['message' => 'محصول از علاقه‌مندی‌ها حذف شد']);
    }

    // نمایش لیست علاقه‌مندی‌های کاربر
    public function list(Request $request)
    {
        $user = $request->user();
        return response()->json($user->favorites()->get());
    }
}
