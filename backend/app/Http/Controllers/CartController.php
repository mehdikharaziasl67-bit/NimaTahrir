<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Tymon\JWTAuth\Facades\JWTAuth;

class CartController extends Controller
{
   public function index(Request $request)
    {
        try {
            $user = $request->user();
            if (!$user) {
                return response()->json(['error' => 'User not authenticated'], 401);
            }

            // گرفتن تمام سبدهای فعال کاربر
            $carts = Cart::with(['items.product'])
                ->where('user_id', $user->id)
                ->where('status', 'active')
                ->get();

            if ($carts->isEmpty()) {
                return response()->json([
                    'message' => 'سبد خرید فعالی موجود نیست.',
                    'carts' => [],
                    'total_price' => 0
                ]);
            }

            // map کردن هر سبد با محصولاتش
            $result = $carts->map(function($cart) {
                $products = $cart->items->map(function($item) {
                    if (!$item->product) return null;
                    return [
                        'cart_item_id' => $item->id,
                        'product_id' => $item->product->id,
                        'title' => $item->product->title,
                        'slug' => $item->product->slug,
                        'price' => $item->price,
                        'quantity' => $item->quantity,
                        'total_price' => $item->total_price,
                        'image' => asset('storage/images/' . $item->product->image),
                    ];
                })->filter();

                // محاسبه مجموع قیمت هر سبد
                $cartTotal = $products->sum('total_price');

                // آپدیت در دیتابیس
                $cart->total_price = $cartTotal;
                $cart->save();

                return [
                    'cart_id' => $cart->id,
                    'total_price' => $cartTotal,
                    'products' => $products,
                ];
            });

            // محاسبه مجموع کل همه سبدهای فعال
            $grandTotal = $result->sum('total_price');

            return response()->json([
                'carts' => $result,
                'total_price' => $grandTotal, // جمع کل همه سبدهای فعال کاربر
            ]);

        } catch (\Exception $e) {
            \Log::error('Cart fetch error: '.$e->getMessage());
            return response()->json(['error' => 'Server Error'], 500);
        }
    }





    public function addItem(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1'
        ]);
        $user=$request->user();
        $cart = Cart::firstOrCreate(
            ['user_id' => $user->id,
             'status' => 'active'],
            ['total_price' => 0]
        );

        $price = $cart->items()->where('product_id', $validated['product_id'])->exists()
            ? $cart->items()->where('product_id', $validated['product_id'])->first()->price
            : $request->input('price', 0);

        $totalPrice = $price * $validated['quantity'];

        $item = $cart->items()->updateOrCreate(
            ['product_id' => $validated['product_id']],
            [
                'quantity' => $validated['quantity'],
                'price' => $price,
                'total_price' => $totalPrice
            ]
        );

        $cart->total_price = $cart->items()->sum('total_price');
        $cart->save();

        return response()->json($item);
    }
    public function removeItem(Request $request, $cartItemId)
    {
        try {
        $user = $request->user();

        if (!$user) {
            return response()->json(['error' => 'User not authenticated'], 401);
        }

        $cartItem = CartItem::where('id', $cartItemId)
            ->whereHas('cart', function ($q) use ($user) {
                $q->where('user_id', $user->id)->where('status', 'active');
            })
            ->first();

        if (!$cartItem) {
            return response()->json(['error' => 'Cart item not found'], 404);
        }

        $cart = $cartItem->cart;

        // حذف آیتم
        $cartItem->delete();

        // محاسبه مجموع جدید
        $cartTotal = $cart->items->sum('total_price');
        $cart->update(['total_price' => $cartTotal]);

        return response()->json([
            'message' => 'Cart item removed successfully',
            'cart_total' => $cartTotal,
        ]);
        } catch (\Exception $e) {
            \Log::error('Remove cart item error: '.$e->getMessage());
            return response()->json(['error' => 'Server Error'], 500);
        }
    }

    public function updateQuantity(Request $request, $cartItemId)
    {
        try {
            $user = $request->user();
            if (!$user) {
                return response()->json(['error' => 'User not authenticated'], 401);
            }

            // اعتبارسنجی ورودی
            $request->validate([
                'quantity' => 'required|integer|min:1',
            ]);

            // پیدا کردن آیتم سبد
            $cartItem = CartItem::with('product', 'cart')
                ->where('id', $cartItemId)
                ->whereHas('cart', function($q) use ($user) {
                    $q->where('user_id', $user->id)->where('status', 'active');
                })
                ->first();

            if (!$cartItem) {
                return response()->json(['error' => 'Cart item not found'], 404);
            }

            // قیمت واحد محصول
            $productPrice = $cartItem->product->price;

            // آپدیت مقدار و قیمت کل آیتم
            $cartItem->update([
                'quantity' => $request->quantity,
                'price' => $productPrice,
                'total_price' => $productPrice * $request->quantity,
            ]);

            // محاسبه مجموع قیمت کل سبد
            $cart = $cartItem->cart;
            $cartTotal = $cart->items->sum('total_price');

            // آپدیت فیلد total_price در جدول carts
            $cart->update([
                'total_price' => $cartTotal,
            ]);

            return response()->json([
                'message' => 'Cart item updated successfully',
                'cart_item' => $cartItem,
                'cart_total' => $cartTotal,
            ]);
        } catch (\Exception $e) {
            \Log::error('Update quantity error: '.$e->getMessage());
            return response()->json(['error' => 'Server Error'], 500);
        }
    }


    public function checkout()
    {
        $cart = Cart::where('user_id', Auth::id())
            ->where('status', 'active')
            ->firstOrFail();

        $cart->status = 'completed';
        $cart->save();

        return response()->json(['message' => 'Checkout completed']);
    }
    public function getCartCount(Request $request)
    {
        $user = $request->user();

        // پیدا کردن سبد خرید فعال کاربر به همراه آیتم‌ها
        $cart = Cart::where('user_id', $user->id)
            ->where('status', 'active')
            ->with('items')
            ->first();

        if (!$cart || $cart->items->isEmpty()) {
            return response()->json([
                'total_quantity' => 0,  // مجموع تعداد کل محصولات
                'total_items'   => 0   // تعداد آیتم‌های منحصربه‌فرد
            ]);
        }

        // محاسبه مجموع تعداد محصولات
        $totalQuantity = $cart->items->sum('quantity');

        // محاسبه تعداد آیتم‌های منحصربه‌فرد
        $totalItems = $cart->items->count();

        return response()->json([
            'total_quantity' => $totalQuantity,
            'total_items'   => $totalItems
        ]);
    }

    // Admin Methods for Order Management

    public function adminIndex()
    {
        try {
            $orders = Order::with(['user', 'items.product'])
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($order) {
                    return [
                        'id' => $order->id,
                        'user_id' => $order->user_id,
                        'user_name' => $order->user->full_name,
                        'user_phone' => $order->user->phone_number,
                        'total_amount' => $order->total_amount,
                        'status' => $order->status,
                        'payment_status' => $order->payment_status,
                        'shipping_address' => $order->shipping_address,
                        'items' => $order->items->map(function ($item) {
                            return [
                                'id' => $item->id,
                                'product_id' => $item->product_id,
                                'product_name' => $item->product_name,
                                'quantity' => $item->quantity,
                                'price' => $item->price,
                                'total' => $item->total
                            ];
                        }),
                        'created_at' => $order->created_at,
                        'updated_at' => $order->updated_at
                    ];
                });

            return response()->json($orders);
        } catch (\Exception $e) {
            // اگر جدول orders وجود ندارد، لیست خالی برگردان
            return response()->json([]);
        }
    }

    public function adminShow($id)
    {
        try {
            $order = Order::with(['user', 'items.product'])
                ->findOrFail($id);

            $orderData = [
                'id' => $order->id,
                'user_id' => $order->user_id,
                'user_name' => $order->user->full_name,
                'user_phone' => $order->user->phone_number,
                'total_amount' => $order->total_amount,
                'status' => $order->status,
                'payment_status' => $order->payment_status,
                'shipping_address' => $order->shipping_address,
                'notes' => $order->notes,
                'items' => $order->items->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'product_id' => $item->product_id,
                        'product_name' => $item->product_name,
                        'quantity' => $item->quantity,
                        'price' => $item->price,
                        'total' => $item->total
                    ];
                }),
                'created_at' => $order->created_at,
                'updated_at' => $order->updated_at
            ];

            return response()->json($orderData);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'سفارش یافت نشد یا جدول orders وجود ندارد'
            ], 404);
        }
    }

    public function updateOrderStatus(Request $request, $id)
    {
        try {
            $order = Order::findOrFail($id);

            $data = $request->validate([
                'status' => 'required|in:pending,processing,shipped,delivered,cancelled'
            ]);

            $order->update($data);

            return response()->json([
                'message' => 'وضعیت سفارش با موفقیت بروزرسانی شد',
                'order' => $order
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'خطا در بروزرسانی وضعیت سفارش'
            ], 500);
        }
    }

    public function adminDestroy($id)
    {
        try {
            $order = Order::findOrFail($id);

            // حذف آیتم‌های سفارش
            $order->items()->delete();

            // حذف سفارش
            $order->delete();

            return response()->json([
                'message' => 'سفارش با موفقیت حذف شد'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'خطا در حذف سفارش'
            ], 500);
        }
    }

}
