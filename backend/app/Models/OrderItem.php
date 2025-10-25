<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'price',
        'product_name' // ذخیره نام محصول در زمان سفارش
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'quantity' => 'integer'
    ];

    /**
     * رابطه با سفارش
     */
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * رابطه با محصول
     */
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * محاسبه مجموع قیمت این آیتم
     */
    public function getTotalAttribute()
    {
        return $this->quantity * $this->price;
    }
}