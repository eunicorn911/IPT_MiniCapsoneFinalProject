<?php
namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\Cart;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        $cartCount = 0;
        if ($request->user()) {
            $cart = Cart::where('user_id', $request->user()->id)->first();
            if ($cart) {
                $items = $cart->items ?? [];
                $cartCount = collect($items)->sum('quantity');
            }
        }

        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user(),
                'isAdmin' => $request->user()?->is_admin ?? false,
            ],
            'flash' => [
                'success' => session('success'),
                'error'   => session('error'),
            ],
            'cartCount' => $cartCount,
        ]);
    }
}