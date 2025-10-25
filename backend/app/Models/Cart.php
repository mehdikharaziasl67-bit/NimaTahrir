<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    protected $fillable = [
        'user_id',
        'status',
        'total_price',
        'discount_amount',
        'shipping_cost',
    ];

    
    public function items()
    {
        return $this->hasMany(CartItem::class, 'cart_id', 'id');
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
