<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class SuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // بررسی وجود سوپر ادمین
        $existingSuperAdmin = User::where('role', 'admin')
                                  ->whereJsonContains('permissions', 'super_admin')
                                  ->first();

        if (!$existingSuperAdmin) {
            User::create([
                'full_name' => 'سوپر ادمین',
                'phone_number' => '09123456789',
                'email' => 'admin@nimashop.com',
                'role' => 'admin',
                'permissions' => ['super_admin'],
                'is_verified' => true,
                'is_active' => true,
                'login_method' => 'phone',
            ]);

            echo "سوپر ادمین ایجاد شد.\n";
        } else {
            echo "سوپر ادمین قبلاً وجود دارد.\n";
        }
    }
}
