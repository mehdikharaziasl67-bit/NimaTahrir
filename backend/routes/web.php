<?php

use Illuminate\Support\Facades\Route;

use Illuminate\Support\Facades\Cache;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/cache-test', function () {
    // ذخیره یک مقدار در کش به مدت 600 ثانیه (10 دقیقه)
    Cache::put('key', 'value', 600);

    // خواندن مقدار ذخیره شده از کش
    $value = Cache::get('key');

    return 'مقدار کش شده: ' . $value;
});
