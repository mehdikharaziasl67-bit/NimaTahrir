<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Models\Product;
use Carbon\Carbon;

class DashboardTestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::first();
        $product = Product::first();

        if ($user && $product) {
            // Create orders for the last 7 days
            for ($i = 0; $i < 20; $i++) {
                $date = Carbon::now()->subDays(rand(0, 6));

                $order = Order::create([
                    'user_id' => $user->id,
                    'total_amount' => rand(100000, 5000000),
                    'status' => ['pending', 'processing', 'shipped', 'delivered', 'cancelled'][array_rand(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])],
                    'payment_status' => 'paid',
                    'created_at' => $date,
                    'updated_at' => $date
                ]);

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->title,
                    'quantity' => rand(1, 5),
                    'price' => $product->price,
                    'created_at' => $date,
                    'updated_at' => $date
                ]);
            }

            echo "Sample orders created successfully\n";
        } else {
            echo "No user or product found\n";
        }
    }
}
