<?php
namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $allImages = \Illuminate\Support\Facades\Cache::get('section_images');
        $sectionImages = array_merge(
            $allImages['landing'] ?? config('section-images.landing'),
            $allImages['shop_category'] ?? config('section-images.shop_category')
        );

        $featuredProducts = Product::where('is_available', true)
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get()
            ->map(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        $categories = [
            ['name' => 'Matcha Powder',       'slug' => 'matcha-powder'],
            ['name' => 'Tools & Accessories', 'slug' => 'tools-accessories'],
            ['name' => 'Gift Sets',           'slug' => 'gift-sets'],
        ];

        return Inertia::render('Landing', [
            'sectionImages'    => $sectionImages,
            'featuredProducts' => $featuredProducts,
            'categories'       => $categories,
        ]);
    }
}