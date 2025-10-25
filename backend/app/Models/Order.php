<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'total_amount',
        'status',
        'payment_status',
        'shipping_address',
        'notes'
    ];

    protected $casts = [
        'total_amount' => 'decimal:2',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    /**
     * رابطه با کاربر
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * رابطه با آیتم‌های سفارش
     */
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * محاسبه مجموع قیمت سفارش
     */
    public function calculateTotal()
    {
        return $this->items()->sum(\DB::raw('quantity * price'));
    }
}