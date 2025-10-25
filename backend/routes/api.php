<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OtpController;
use App\Http\Controllers\OtpAdminController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\SliderController;
use App\Http\Controllers\UserController;


//refresh tokan
Route::get('/refresh',[AuthController::class,'refresh']);

//categories
Route::get('/categories',[CategoryController::class,'categories']);
Route::get('/categories/tree',[CategoryController::class,'tree']);
Route::get('/categories/parents',[CategoryController::class,'getUniqueParents']);
Route::get('/categories/all',[CategoryController::class,'getUniqueParents']);
//product
Route::get('/products', [ProductsController::class, 'index']);
Route::get('/products/latestProduct', [ProductsController::class, 'latestProduct']);
Route::get('/products/featured', [ProductsController::class, 'featuredProduct']);
Route::get('/products/discounts', [ProductsController::class, 'discountsProduct']);
Route::get('/products/popular', [ProductsController::class, 'popularProduct']);
Route::get('/products/{id}', [ProductsController::class, 'show']);
Route::get('/products/category/{slug}', [ProductsController::class, 'productsByCategorySlug']);
Route::post('/products', [ProductsController::class, 'store']);

//sliders
Route::get('/sliders', [SliderController::class, 'getSliderImages']);
Route::get('/banners/special', [SliderController::class, 'getSpecialBanners']);
Route::post('/sliders', [SliderController::class, 'store']);

//logo
Route::get('/logo', [SliderController::class, 'getLogoImages']);

//admin auth routes
Route::post('/admin/check-admin', [OtpAdminController::class, 'checkAdmin']);
Route::post('/admin/send-otp', [OtpAdminController::class, 'sendOtp']);
Route::post('/admin/verify-otp', [OtpAdminController::class, 'verifyOtp']);
Route::post('/admin/logout', [OtpAdminController::class, 'logout']);

// Admin Routes - محافظت شده با middleware احراز هویت
Route::middleware(['jwt.auth', 'admin'])->prefix('admin')->group(function () {
    // Dashboard Stats
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);

    // Permissions - باید برای همه ادمین‌ها در دسترس باشد
    Route::get('/permissions', [AdminController::class, 'getAvailablePermissions']);

    // Users Stats and Management
    Route::get('/users/stats', [UserController::class, 'getStats']);
    Route::get('/users/search', [UserController::class, 'search']);
    Route::put('/users/{id}/toggle-status', [UserController::class, 'toggleUserStatus']);
    Route::post('/users/{id}/resend-verification', [UserController::class, 'resendVerification']);

    // Products Management
    Route::get('/products', [ProductsController::class, 'adminIndex']);
    Route::get('/products/{id}', [ProductsController::class, 'adminShow']);
    Route::post('/products', [ProductsController::class, 'adminStore']);
    Route::put('/products/{id}', [ProductsController::class, 'adminUpdate']);
    Route::delete('/products/{id}', [ProductsController::class, 'adminDestroy']);

    // Orders Management
    Route::get('/orders', [CartController::class, 'adminIndex']);
    Route::get('/orders/{id}', [CartController::class, 'adminShow']);
    Route::put('/orders/{id}/status', [CartController::class, 'updateOrderStatus']);
    Route::delete('/orders/{id}', [CartController::class, 'adminDestroy']);

    // Users Management
    Route::get('/users', [UserController::class, 'adminIndex']);
    Route::get('/users/{id}', [UserController::class, 'adminShow']);
    Route::put('/users/{id}/role', [UserController::class, 'updateUserRole']);
    Route::delete('/users/{id}', [UserController::class, 'adminDestroy']);

    // Categories Management
    
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{id}', [CategoryController::class, 'show']);
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::put('/categories/{id}', [CategoryController::class, 'update']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
    Route::put('/categories/{id}/toggle-status', [CategoryController::class, 'toggleStatus']);
    Route::get('/categories/tree', [CategoryController::class, 'tree']);

    // Sliders Management
    Route::get('/sliders', [SliderController::class, 'index']);
    Route::post('/sliders', [SliderController::class, 'store']);
    Route::put('/sliders/{slider}', [SliderController::class, 'update']);
    Route::delete('/sliders/{slider}', [SliderController::class, 'destroy']);
});

// Super Admin Routes - فقط برای سوپر ادمین
Route::middleware(['jwt.auth', 'admin:manage_users'])->prefix('admin')->group(function () {
    // Admin Management
    Route::get('/admins', [AdminController::class, 'index']);
    Route::get('/admins/{id}', [AdminController::class, 'show']);
    Route::post('/admins', [AdminController::class, 'store']);
    Route::put('/admins/{id}', [AdminController::class, 'update']);
    Route::delete('/admins/{id}', [AdminController::class, 'destroy']);
    Route::put('/admins/{id}/toggle-status', [AdminController::class, 'toggleStatus']);
});
