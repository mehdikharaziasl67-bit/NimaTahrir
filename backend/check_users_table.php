<?php

require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "بررسی ساختار جدول users:\n";

try {
    $columns = Illuminate\Support\Facades\Schema::getColumnListing('users');

    echo "ستون‌های موجود در جدول users:\n";
    foreach($columns as $column) {
        echo "- " . $column . "\n";
    }

    echo "\nبررسی وجود ستون‌های مورد نیاز:\n";
    $requiredColumns = ['otp', 'otp_expires_at', 'role', 'permissions', 'is_active'];

    foreach($requiredColumns as $col) {
        $exists = in_array($col, $columns);
        echo "- " . $col . ": " . ($exists ? "موجود ✓" : "ناموجود ✗") . "\n";
    }

} catch (Exception $e) {
    echo "خطا: " . $e->getMessage() . "\n";
}
