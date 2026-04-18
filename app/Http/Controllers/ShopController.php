<?php
namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class ShopController extends Controller
{
    public function index()
    {
        $allImages = \Illuminate\Support\Facades\Cache::get('section_images');
        $sectionImages = $allImages['shop_category'] ?? config('section-images.shop_category');

        $products = Product::where('is_available', true)
            ->orderBy('created_at', 'desc')
            ->paginate(9)
            ->through(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        return Inertia::render('Products/Index', [
            'sectionImages' => $sectionImages,
            'products'      => $products,
        ]);
    }
}
