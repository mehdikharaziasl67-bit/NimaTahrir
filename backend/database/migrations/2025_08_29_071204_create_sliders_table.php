<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('sliders', function (Blueprint $table) {
            $table->id();
            $table->string('image');     // مسیر عکس
            $table->string('title');     // عنوان
            $table->string('subtitle');  // توضیح کوتاه
            $table->string('link');      // لینک CTA
            $table->boolean('is_active')->default(true); // فعال یا غیرفعال بودن
            $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sliders');
    }
};
