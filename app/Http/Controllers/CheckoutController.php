<?php
namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function index()
    {
        $cart  = Cart::where('user_id', Auth::id())->first();
        $items = $cart ? $cart->items_with_products : [];

        if (empty($items)) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $subtotal = collect($items)->sum('subtotal');
        $shipping = 100.00;

        return Inertia::render('Checkout/Index', [
            'items'       => $items,
            'subtotal'    => $subtotal,
            'shippingFee' => $shipping,
            'total'       => $subtotal + $shipping,
            'user'        => Auth::user(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'full_name'      => 'required|string|max:255',
            'phone'          => 'required|string|max:20',
            'address'        => 'required|string|max:500',
            'city'           => 'required|string|max:100',
            'province'       => 'required|string|max:100',
            'postal_code'    => 'required|string|max:10',
            'payment_method' => 'required|in:cod,bank_transfer',
            'notes'          => 'nullable|string|max:500',
        ]);

        $cart  = Cart::where('user_id', Auth::id())->first();
        $items = $cart ? $cart->items_with_products : [];

        if (empty($items)) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        DB::transaction(function () use ($request, $items, $cart) {
            $subtotal = collect($items)->sum('subtotal');
            $shipping = 100.00;

            // Decrement stock
            foreach ($items as $item) {
                $product = Product::find($item['product_id']);
                if ($product) {
                    $product->decrement('stock', $item['quantity']);
                    if ($product->stock <= 0) {
                        $product->update(['is_available' => false]);
                    }
                }
            }

            $order = Order::create([
                'user_id'       => Auth::id(),
                'order_number'  => Order::generateOrderNumber(),
                'subtotal'      => $subtotal,
                'shipping_fee'  => $shipping,
                'total'         => $subtotal + $shipping,
                'status'        => 'pending',
                'payment_method'=> $request->payment_method,
                'shipping_address' => [
                    'full_name'   => $request->full_name,
                    'phone'       => $request->phone,
                    'address'     => $request->address,
                    'city'        => $request->city,
                    'province'    => $request->province,
                    'postal_code' => $request->postal_code,
                ],
                'items' => $items,
                'notes' => $request->notes,
            ]);

            // Clear cart
            $cart->update(['items' => []]);

            session(['last_order_id' => $order->id]);
        });

        return redirect()->route('order.confirmation');
    }
}