<?php

namespace App\Services;

use BaconQrCode\Renderer\Image\Png;
use BaconQrCode\Writer;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class QRCodeService
{
    public static function generateProductQR($product)
    {
        try {
            $data = [
                'product_id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'url' => route('products.show', $product->slug),
            ];

            // Force GD backend and generate QR code
            $qrCode = \SimpleSoftwareIO\QrCode\Facades\QrCode::format('png')
                ->size(300)
                ->margin(10)
                ->encoding('UTF-8')
                ->errorCorrection('H')
                ->merge(null, 0.5, true)
                ->generate(json_encode($data));

            $filename = 'qrcodes/product_' . $product->id . '_' . Str::random(10) . '.png';
            $filePath = 'qrcodes/' . $filename;
            
            Storage::disk('public')->put($filePath, $qrCode);
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('QR code generated for product: ' . $product->name);
            return $filename;
        } catch (\Exception $e) {
            Log::error('QR code generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateOrderQR($order)
    {
        try {
            $data = [
                'order_id' => $order->id,
                'order_number' => $order->order_number,
                'total' => $order->total,
                'status' => $order->status,
                'url' => route('orders.show', $order->id),
            ];

            // Force GD backend and generate QR code
            $qrCode = \SimpleSoftwareIO\QrCode\Facades\QrCode::format('png')
                ->size(300)
                ->margin(10)
                ->encoding('UTF-8')
                ->errorCorrection('H')
                ->merge(null, 0.5, true)
                ->generate(json_encode($data));

            $filename = 'qrcodes/order_' . $order->id . '_' . Str::random(10) . '.png';
            $filePath = 'qrcodes/' . $filename;
            
            Storage::disk('public')->put($filePath, $qrCode);
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('QR code generated for order: ' . $order->order_number);
            return $filename;
        } catch (\Exception $e) {
            Log::error('QR code generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateContactQR($contactInfo = [])
    {
        try {
            $data = [
                'type' => 'contact',
                'info' => $contactInfo,
                'url' => route('contact'),
                'generated_at' => now()->toISOString(),
            ];

            // Force GD backend and generate QR code
            $qrCode = \SimpleSoftwareIO\QrCode\Facades\QrCode::format('png')
                ->size(300)
                ->margin(10)
                ->encoding('UTF-8')
                ->errorCorrection('H')
                ->merge(null, 0.5, true)
                ->generate(json_encode($data));

            $filename = 'qrcodes/contact_' . Str::random(10) . '.png';
            $filePath = 'qrcodes/' . $filename;
            
            Storage::disk('public')->put($filePath, $qrCode);
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('Contact QR code generated');
            return $filename;
        } catch (\Exception $e) {
            Log::error('QR code generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateURLQR($url, $title = null)
    {
        try {
            $data = [
                'type' => 'url',
                'url' => $url,
                'title' => $title,
                'generated_at' => now()->toISOString(),
            ];

            // Force GD backend and generate QR code
            $qrCode = \SimpleSoftwareIO\QrCode\Facades\QrCode::format('png')
                ->size(300)
                ->margin(10)
                ->encoding('UTF-8')
                ->errorCorrection('H')
                ->merge(null, 0.5, true)
                ->generate(json_encode($data));

            $filename = 'qrcodes/url_' . Str::random(10) . '.png';
            $filePath = 'qrcodes/' . $filename;
            
            Storage::disk('public')->put($filePath, $qrCode);
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('URL QR code generated: ' . $url);
            return $filename;
        } catch (\Exception $e) {
            Log::error('QR code generation failed: ' . $e->getMessage());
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
            Log::error('Failed to sync QR code to public: ' . $e->getMessage());
        }
    }

    public static function deleteQR($filename)
    {
        try {
            Storage::disk('public')->delete('qrcodes/' . $filename);
            
            $publicPath = public_path('storage/qrcodes/' . $filename);
            if (file_exists($publicPath)) {
                unlink($publicPath);
            }
            
            return true;
        } catch (\Exception $e) {
            Log::error('QR code deletion failed: ' . $e->getMessage());
            return false;
        }
    }
}
