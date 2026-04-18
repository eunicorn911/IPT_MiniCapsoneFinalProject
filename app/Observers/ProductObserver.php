<?php

namespace App\Observers;

use App\Models\Product;
use App\Services\ImageService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class ProductObserver
{
    public function created(Product $product)
    {
        Log::info('Product created: ' . $product->name);
        
        // Send notification to admin users
        $this->notifyAdminUsers('New Product Added', $product->name . ' has been added to the catalog.');
        
        // Clear caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');
    }

    public function updated(Product $product)
    {
        Log::info('Product updated: ' . $product->name);
        
        // Send notification to admin users
        $this->notifyAdminUsers('Product Updated', $product->name . ' has been updated.');
        
        // Clear caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');
    }

    public function deleted(Product $product)
    {
        Log::info('Product deleted: ' . $product->name);
        
        // Clean up images
        if ($product->image) {
            ImageService::delete($product->image);
        }
        
        // Send notification to admin users
        $this->notifyAdminUsers('Product Deleted', $product->name . ' has been removed from the catalog.');
        
        // Clear caches
        Cache::forget('products.cache');
        Cache::forget('featured_products');
        Cache::forget('section_images');
    }

    private function notifyAdminUsers($title, $message)
    {
        try {
            $adminUsers = \App\Models\User::whereHas('roles', function ($query) {
                $query->where('name', 'super-admin');
            })->get();

            foreach ($adminUsers as $admin) {
                // Here you could implement a notification system
                Log::info('Admin notification sent to ' . $admin->email . ': ' . $title . ' - ' . $message);
            }
        } catch (\Exception $e) {
            Log::error('Failed to send admin notification: ' . $e->getMessage());
        }
    }
}
