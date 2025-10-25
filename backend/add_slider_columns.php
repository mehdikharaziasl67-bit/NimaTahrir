<?php
// Script to manually add missing columns to sliders table
// This script should be run if the migration fails or hasn't been run yet

require_once 'vendor/autoload.php';
require_once 'bootstrap/app.php';

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

// Initialize Laravel app
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    // Check if columns exist, and add them if they don't
    if (!Schema::hasColumn('sliders', 'cta_text')) {
        DB::statement('ALTER TABLE sliders ADD cta_text VARCHAR(255) NULL');
        echo "Added cta_text column\n";
    }

    if (!Schema::hasColumn('sliders', 'badge')) {
        DB::statement('ALTER TABLE sliders ADD badge VARCHAR(255) NULL');
        echo "Added badge column\n";
    }

    if (!Schema::hasColumn('sliders', 'order')) {
        DB::statement('ALTER TABLE sliders ADD `order` INT DEFAULT 0');
        echo "Added order column\n";
    }

    echo "All columns added successfully!\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
