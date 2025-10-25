<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class SliderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Check if sliders table exists
        if (Schema::hasTable('sliders')) {
            // Check if we have any sliders already
            $count = DB::table('sliders')->count();

            if ($count === 0) {
                // Add sample sliders
                DB::table('sliders')->insert([
                    [
                        'image' => 'slider/sample1.jpg',
                        'title' => 'تخفیف ویژه تابستان',
                        'subtitle' => 'تا ۵۰٪ تخفیف روی تمام محصولات نوشت‌افزار',
                        'link' => '/products',
                        'cta_text' => 'همین حالا خرید کن',
                        'badge' => 'ویژه',
                        'order' => 1,
                        'is_active' => true,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ],
                    [
                        'image' => 'slider/sample2.jpg',
                        'title' => 'پک‌های ویژه دانش‌آموزی',
                        'subtitle' => 'کامل‌ترین مجموعه لوازم‌التحریر برای مدرسه',
                        'link' => '/products',
                        'cta_text' => 'مشاهده پک‌ها',
                        'badge' => null,
                        'order' => 2,
                        'is_active' => true,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ],
                    [
                        'image' => 'slider/sample3.jpg',
                        'title' => 'جدیدترین محصولات',
                        'subtitle' => 'معرفی جدیدترین لوازم‌التحریر با کیفیت بالا',
                        'link' => '/products/new',
                        'cta_text' => 'مشاهده جدیدترین‌ها',
                        'badge' => 'جدید',
                        'order' => 3,
                        'is_active' => true,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ],
                ]);

                echo "Sample sliders added successfully!\n";
            } else {
                echo "Sliders already exist in database. Skipping seed.\n";
            }
        } else {
            echo "Sliders table does not exist. Please run migrations first.\n";
        }
    }
}
