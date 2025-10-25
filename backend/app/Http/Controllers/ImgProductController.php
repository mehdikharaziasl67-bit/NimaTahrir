<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;

class ImgProductController extends Controller
{
    public function getSliderImages()
{
    $files = Storage::disk('public')->files('slider');

    $images = array_map(function ($file) {
        return [
            'filename' => basename($file), // فقط نام فایل
            'url' => asset(Storage::url($file)), // لینک قابل استفاده در فرانت‌اند
        ];
    }, $files);

    return response()->json($images);
}
}
