<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\ImageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query();
        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }
        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $products = $query->latest()->paginate(10)->withQueryString();
        $products->getCollection()->transform(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        return Inertia::render('Admin/Products/Index', [
            'products'   => $products,
            'categories' => Product::distinct()->pluck('category'),
            'filters'    => $request->only(['search', 'category']),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'              => 'required|string|max:255',
            'description'       => 'required|string',
            'short_description' => 'nullable|string|max:255',
            'price'             => 'required|numeric|min:0',
            'stock'             => 'required|integer|min:0',
            'category'          => 'required|string',
            'is_available'      => 'sometimes|boolean',
            'image'             => 'nullable|image|max:10240',
        ]);

        // Set default value for is_available if not provided
        $data['is_available'] = $request->has('is_available') ? $request->boolean('is_available') : true;

        if ($request->hasFile('image')) {
            $data['image'] = ImageService::upload($request->file('image'), 'products', 800, 600);
        }

        $data['slug'] = \Str::slug($data['name']) . '-' . uniqid();
        $product = Product::create($data);

        // Clear any product-related caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');

        return redirect()->route('admin.products.index')->with('success', 'Product "' . $product->name . '" created successfully and is now live on the store.');
    }

    public function update(Request $request, Product $product)
    {
        $data = $request->validate([
            'name'              => 'required|string|max:255',
            'description'       => 'required|string',
            'short_description' => 'nullable|string|max:255',
            'price'             => 'required|numeric|min:0',
            'stock'             => 'required|integer|min:0',
            'category'          => 'required|string',
            'is_available'      => 'boolean',
            'image'             => 'nullable|image|max:10240',
        ]);

        if ($request->hasFile('image')) {
            if ($product->image) ImageService::delete($product->image);
            $data['image'] = ImageService::upload($request->file('image'), 'products', 800, 600);
        }

        $product->update($data);

        // Clear any product-related caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');

        return redirect()->route('admin.products.index')->with('success', 'Product "' . $product->name . '" updated successfully.');
    }

    public function destroy(Product $product)
    {
        if ($product->image) {
            ImageService::delete($product->image);
        }
        $product->delete();

        // Clear any product-related caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');

        return redirect()->route('admin.products.index')->with('success', 'Product deleted.');
    }

    public function toggleAvailability(Product $product)
    {
        $product->update(['is_available' => !$product->is_available]);
        return back()->with('success', 'Availability updated.');
    }

    public function generateQR(Request $request)
    {
        $product = Product::findOrFail($request->product_id);
        
        try {
            $qrCode = \App\Services\QRCodeService::generateProductQR($product);
            
            if ($qrCode) {
                return response()->json([
                    'success' => true,
                    'qr_code_url' => asset('storage/qrcodes/' . $qrCode),
                    'message' => 'QR code generated successfully for ' . $product->name
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'Failed to generate QR code'
                ], 500);
            }
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }
}