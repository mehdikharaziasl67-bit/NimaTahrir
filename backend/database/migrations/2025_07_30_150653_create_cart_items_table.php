<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('cart_items', function (Blueprint $table) {
            $table->bigIncrements('id');

            // اطمینان از اینکه نوع ستون ها با جدول مرجع یکی باشد
            $table->unsignedBigInteger('cart_id');
            $table->unsignedBigInteger('product_id');

            $table->unsignedInteger('quantity')->default(1);
            $table->decimal('price', 12, 2); // قیمت واحد
            $table->decimal('total_price', 12, 2); // quantity * price
            $table->timestamps();

            // foreign key ها
            $table->foreign('cart_id')->references('id')->on('carts')->onDelete('cascade');
            $table->foreign('product_id')->references('id')->on('products')->onDelete('cascade');
        });
    }

    public function down(): void {
        Schema::dropIfExists('cart_items');
    }
};
