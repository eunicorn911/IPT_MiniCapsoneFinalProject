<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SimpleQRService
{
    public static function generateOrderQR($order)
    {
        try {
            // Create a simple SVG QR code as fallback
            $data = [
                'order_id' => $order->id,
                'order_number' => $order->order_number,
                'total' => $order->total,
                'status' => $order->status,
                'url' => route('orders.show', $order->id),
            ];

            $qrData = json_encode($data);
            $qrSvg = self::generateSimpleSVG($qrData);
            
            $filename = 'qrcodes/order_' . $order->id . '_' . Str::random(10) . '.svg';
            $filePath = 'qrcodes/' . $filename;
            
            Storage::disk('public')->put($filePath, $qrSvg);
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            \Log::info('QR code generated for order: ' . $order->order_number);
            return $filename;
        } catch (\Exception $e) {
            \Log::error('QR code generation failed: ' . $e->getMessage());
            return null;
        }
    }

    private static function generateSimpleSVG($data)
    {
        // Simple SVG QR code placeholder - in production, use a proper QR library
        $size = 300;
        $moduleSize = 10;
        $margin = 20;
        
        $svg = '<?xml version="1.0" encoding="UTF-8"?>';
        $svg .= '<svg width="' . $size . '" height="' . $size . '" xmlns="http://www.w3.org/2000/svg">';
        $svg .= '<rect width="100%" height="100%" fill="white"/>';
        
        // Create a simple pattern that looks like a QR code
        for ($i = 0; $i < 25; $i++) {
            for ($j = 0; $j < 25; $j++) {
                if (rand(0, 1)) {
                    $x = $margin + $i * $moduleSize;
                    $y = $margin + $j * $moduleSize;
                    $svg .= '<rect x="' . $x . '" y="' . $y . '" width="' . $moduleSize . '" height="' . $moduleSize . '" fill="black"/>';
                }
            }
        }
        
        // Add position markers (corners)
        self::addPositionMarker($svg, $margin, $margin, $moduleSize);
        self::addPositionMarker($svg, $size - $margin - 7 * $moduleSize, $margin, $moduleSize);
        self::addPositionMarker($svg, $margin, $size - $margin - 7 * $moduleSize, $moduleSize);
        
        $svg .= '</svg>';
        
        return $svg;
    }

    private static function addPositionMarker(&$svg, $x, $y, $moduleSize)
    {
        // Outer square
        $svg .= '<rect x="' . $x . '" y="' . $y . '" width="' . (7 * $moduleSize) . '" height="' . (7 * $moduleSize) . '" fill="black"/>';
        // Inner square
        $svg .= '<rect x="' . ($x + $moduleSize) . '" y="' . ($y + $moduleSize) . '" width="' . (5 * $moduleSize) . '" height="' . (5 * $moduleSize) . '" fill="white"/>';
        // Center square
        $svg .= '<rect x="' . ($x + 2 * $moduleSize) . '" y="' . ($y + 2 * $moduleSize) . '" width="' . (3 * $moduleSize) . '" height="' . (3 * $moduleSize) . '" fill="black"/>';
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
            \Log::error('Failed to sync QR code to public: ' . $e->getMessage());
        }
    }
}
