<?php
namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function confirmation()
    {
        $orderId = session('last_order_id');
        if (!$orderId) {
            return redirect()->route('home');
        }

        $order = Order::where('id', $orderId)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        return Inertia::render('Order/Confirmation', [
            'order' => $order,
        ]);
    }

    public function index()
    {
        $orders = Order::where('user_id', Auth::id())
            ->latest()
            ->paginate(10);

        return Inertia::render('Order/Index', ['orders' => $orders]);
    }

    public function show(Order $order)
    {
        // Ensure user can only view their own orders
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        // Add image URLs to order items
        $orderData = $order->toArray();
        $orderData['items'] = collect($order->items)->map(function ($item) {
            // Get product image if available
            $product = \App\Models\Product::find($item['product_id']);
            if ($product) {
                $item['image'] = $product->image;
                $item['image_url'] = $product->image_url;
            } else {
                $item['image'] = null;
                $item['image_url'] = null;
            }
            return $item;
        });

        return Inertia::render('Order/Show', [
            'order' => $orderData,
        ]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        // Ensure user can only update their own orders
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        $request->validate([
            'status' => 'required|in:received,cancelled'
        ]);

        // Only allow status changes from pending orders
        if ($order->status !== 'pending') {
            return back()->with('error', 'Order status can only be changed for pending orders.');
        }

        $order->update(['status' => $request->status]);

        $message = $request->status === 'received' 
            ? 'Order marked as received. Thank you for your purchase!' 
            : 'Order has been cancelled.';

        return back()->with('success', $message);
    }

    public function generateQR(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        
        // Ensure user can only generate QR for their own orders
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }
        
        try {
            $qrCode = \App\Services\SimpleQRService::generateOrderQR($order);
            
            if ($qrCode) {
                return back()->with('qr_code_url', asset('storage/qrcodes/' . $qrCode))
                    ->with('success', 'QR code generated successfully for order #' . $order->order_number);
            } else {
                return back()->with('error', 'Failed to generate QR code');
            }
        } catch (\Exception $e) {
            return back()->with('error', 'Error: ' . $e->getMessage());
        }
    }
}