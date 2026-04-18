<?php
namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CartController extends Controller
{
    private function getCart()
    {
        return Cart::firstOrCreate(['user_id' => Auth::id()]);
    }

    public function index()
    {
        $cart  = $this->getCart();
        $items = $cart->items_with_products;

        $subtotal = collect($items)->sum('subtotal');
        $shipping = $subtotal > 0 ? 100.00 : 0.00;

        return Inertia::render('Cart/Index', [
            'items'       => $items,
            'subtotal'    => $subtotal,
            'shippingFee' => $shipping,
            'total'       => $subtotal + $shipping,
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1|max:99',
        ]);

        $product = Product::findOrFail($request->product_id);

        if (!$product->is_available || $product->stock < $request->quantity) {
            return back()->with('error', 'Product not available or insufficient stock.');
        }

        $cart  = $this->getCart();
        $items = $cart->items ?? [];

        $found = false;
        foreach ($items as &$item) {
            if ($item['product_id'] == $request->product_id) {
                $newQty = $item['quantity'] + $request->quantity;
                $item['quantity'] = min($newQty, $product->stock);
                $found = true;
                break;
            }
        }

        if (!$found) {
            $items[] = ['product_id' => $request->product_id, 'quantity' => $request->quantity];
        }

        $cart->items = $items;
        $cart->save();

        return back()->with('success', 'Added to cart!');
    }

    public function update(Request $request, $productId)
    {
        $request->validate(['quantity' => 'required|integer|min:1|max:99']);

        $product = Product::findOrFail($productId);
        $cart    = $this->getCart();
        $items   = $cart->items ?? [];

        foreach ($items as &$item) {
            if ($item['product_id'] == $productId) {
                $item['quantity'] = min($request->quantity, $product->stock);
                break;
            }
        }

        $cart->items = $items;
        $cart->save();

        return back();
    }

    public function remove($productId)
    {
        $cart        = $this->getCart();
        $cart->items = array_values(array_filter($cart->items ?? [], fn($i) => $i['product_id'] != $productId));
        $cart->save();

        return back()->with('success', 'Item removed.');
    }
}