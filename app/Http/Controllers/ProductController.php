<?php
namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $allImages = \Illuminate\Support\Facades\Cache::get('section_images');
        $sectionImages = $allImages['shop_category'] ?? config('section-images.shop_category');

        $query = Product::where('is_available', true);

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->description . '%');
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        match ($request->sort) {
            'price_asc'  => $query->orderBy('price', 'asc'),
            'price_desc' => $query->orderBy('price', 'desc'),
            default      => $query->latest(),
        };

        $products = $query->paginate(9)->withQueryString();
        $products->getCollection()->transform(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        return Inertia::render('Products/Index', [
            'products'      => $products,
            'sectionImages' => $sectionImages,
            'categories'    => Product::distinct()->pluck('category'),
            'filters'       => $request->only(['search', 'category', 'sort']),
        ]);
    }

    public function show($slug)
    {
        $product = Product::where('slug', $slug)->where('is_available', true)->firstOrFail();
        $related = Product::where('category', $product->category)
            ->where('id', '!=', $product->id)
            ->where('is_available', true)
            ->limit(4)
            ->get()
            ->map(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        // Load reviews with user data
        $reviews = $product->reviews()->with('user:id,name')->latest()->get();

        return Inertia::render('Products/Show', [
            'product' => array_merge($product->toArray(), ['image_url' => $product->image_url]),
            'related' => $related,
            'reviews' => $reviews,
        ]);
    }
}