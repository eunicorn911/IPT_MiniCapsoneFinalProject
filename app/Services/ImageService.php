<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;
use Intervention\Image\Facades\Image;
use Illuminate\Support\Str;

class ImageService
{
    public static function upload($image, $directory = 'products', $width = 800, $height = 600)
    {
        if (!$image) {
            return null;
        }

        try {
            // Generate unique filename
            $filename = Str::uuid() . '.' . $image->getClientOriginalExtension();
            
            // Resize and optimize image
            $processedImage = Image::make($image)
                ->resize($width, $height, function ($constraint) {
                    $constraint->aspectRatio();
                    $constraint->upsize();
                })
                ->encode('jpg', 85);

            // Store original image
            $path = $image->storeAs($directory, $filename, 'public');
            
            // Store processed image
            $processedPath = $directory . '/' . $filename;
            Storage::disk('public')->put($processedPath, $processedImage);
            
            // Sync to public directory for accessibility
            self::syncToPublic($processedPath);
            
            return $processedPath;
        } catch (\Exception $e) {
            \Log::error('Image upload failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function uploadMultiple($images, $directory = 'products')
    {
        $paths = [];
        
        foreach ($images as $image) {
            $path = self::upload($image, $directory);
            if ($path) {
                $paths[] = $path;
            }
        }
        
        return $paths;
    }

    public static function delete($path)
    {
        try {
            // Delete from storage
            Storage::disk('public')->delete($path);
            
            // Delete from public directory
            self::deleteFromPublic($path);
            
            return true;
        } catch (\Exception $e) {
            \Log::error('Image deletion failed: ' . $e->getMessage());
            return false;
        }
    }

    public static function createThumbnail($imagePath, $width = 300, $height = 300)
    {
        try {
            $fullPath = storage_path('app/public/' . $imagePath);
            
            if (!file_exists($fullPath)) {
                return null;
            }

            $thumbnail = Image::make($fullPath)
                ->resize($width, $height, function ($constraint) {
                    $constraint->aspectRatio();
                    $constraint->upsize();
                })
                ->encode('jpg', 85);

            $thumbnailPath = 'thumbnails/' . basename($imagePath);
            Storage::disk('public')->put($thumbnailPath, $thumbnail);
            
            // Sync thumbnail to public
            self::syncToPublic($thumbnailPath);
            
            return $thumbnailPath;
        } catch (\Exception $e) {
            \Log::error('Thumbnail creation failed: ' . $e->getMessage());
            return null;
        }
    }

    private static function syncToPublic($path)
    {
        try {
            $sourcePath = storage_path('app/public/' . $path);
            $publicPath = public_path('storage/' . $path);
            
            $directory = dirname($publicPath);
            if (!is_dir($directory)) {
                mkdir($directory, 0755, true);
            }
            
            if (file_exists($sourcePath)) {
                copy($sourcePath, $publicPath);
            }
        } catch (\Exception $e) {
            \Log::error('Failed to sync to public: ' . $e->getMessage());
        }
    }

    private static function deleteFromPublic($path)
    {
        try {
            $publicPath = public_path('storage/' . $path);
            if (file_exists($publicPath)) {
                unlink($publicPath);
            }
        } catch (\Exception $e) {
            \Log::error('Failed to delete from public: ' . $e->getMessage());
        }
    }
}
