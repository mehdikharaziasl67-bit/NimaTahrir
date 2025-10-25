<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update any users that might have been incorrectly set to 'user' but should be 'admin'
        DB::table('users')
            ->where('role', 'user')
            ->where(function ($query) {
                $query->where('permissions', 'like', '%super_admin%')
                      ->orWhere('permissions', 'like', '%admin%');
            })
            ->update(['role' => 'admin']);

        // Ensure the role column has the correct enum values
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin', 'customer') DEFAULT 'customer'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // No need to reverse this migration
    }
};
