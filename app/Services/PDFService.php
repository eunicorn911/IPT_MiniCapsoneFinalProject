<?php

namespace App\Services;

use Dompdf\Dompdf;
use Dompdf\Options;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class PDFService
{
    public static function generateOrderPDF($order)
    {
        try {
            $data = [
                'order' => $order,
                'customer' => $order->user,
                'items' => $order->items ?? [],
            ];

            $html = View::make('pdfs.order-invoice', $data)->render();
            
            $options = new Options();
            $options->set('defaultFont', 'Arial');
            $options->set('isRemoteEnabled', true);
            $options->set('isHtml5ParserEnabled', true);
            
            $dompdf = new Dompdf($options);
            $dompdf->loadHtml($html);
            $dompdf->setPaper('A4', 'portrait');
            
            $filename = 'order_' . $order->order_number . '_' . date('Y-m-d') . '.pdf';
            $filePath = 'pdfs/' . $filename;
            
            Storage::disk('public')->put($filePath, $dompdf->output());
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('Order PDF generated: ' . $filename);
            return $filePath;
        } catch (\Exception $e) {
            Log::error('PDF generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateProductCatalogPDF($products)
    {
        try {
            $data = [
                'products' => $products,
                'generated_at' => now(),
            ];

            $html = View::make('pdfs.product-catalog', $data)->render();
            
            $options = new Options();
            $options->set('defaultFont', 'Arial');
            $options->set('isRemoteEnabled', true);
            $options->set('isHtml5ParserEnabled', true);
            
            $dompdf = new Dompdf($options);
            $dompdf->loadHtml($html);
            $dompdf->setPaper('A4', 'portrait');
            
            $filename = 'product_catalog_' . date('Y-m-d_H-i-s') . '.pdf';
            $filePath = 'pdfs/' . $filename;
            
            Storage::disk('public')->put($filePath, $dompdf->output());
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('Product catalog PDF generated: ' . $filename);
            return $filePath;
        } catch (\Exception $e) {
            Log::error('PDF generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateSalesReportPDF($orders, $startDate, $endDate)
    {
        try {
            $data = [
                'orders' => $orders,
                'start_date' => $startDate,
                'end_date' => $endDate,
                'generated_at' => now(),
                'total_sales' => $orders->sum('total'),
                'total_orders' => $orders->count(),
            ];

            $html = View::make('pdfs.sales-report', $data)->render();
            
            $options = new Options();
            $options->set('defaultFont', 'Arial');
            $options->set('isRemoteEnabled', true);
            $options->set('isHtml5ParserEnabled', true);
            
            $dompdf = new Dompdf($options);
            $dompdf->loadHtml($html);
            $dompdf->setPaper('A4', 'landscape');
            
            $filename = 'sales_report_' . date('Y-m-d_H-i-s') . '.pdf';
            $filePath = 'pdfs/' . $filename;
            
            Storage::disk('public')->put($filePath, $dompdf->output());
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('Sales report PDF generated: ' . $filename);
            return $filePath;
        } catch (\Exception $e) {
            Log::error('PDF generation failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function generateInventoryReportPDF($products)
    {
        try {
            $data = [
                'products' => $products,
                'generated_at' => now(),
                'total_products' => $products->count(),
                'total_stock' => $products->sum('stock'),
                'low_stock_products' => $products->where('stock', '<=', 5)->count(),
            ];

            $html = View::make('pdfs.inventory-report', $data)->render();
            
            $options = new Options();
            $options->set('defaultFont', 'Arial');
            $options->set('isRemoteEnabled', true);
            $options->set('isHtml5ParserEnabled', true);
            
            $dompdf = new Dompdf($options);
            $dompdf->loadHtml($html);
            $dompdf->setPaper('A4', 'portrait');
            
            $filename = 'inventory_report_' . date('Y-m-d_H-i-s') . '.pdf';
            $filePath = 'pdfs/' . $filename;
            
            Storage::disk('public')->put($filePath, $dompdf->output());
            
            // Sync to public directory
            self::syncToPublic($filePath);
            
            Log::info('Inventory report PDF generated: ' . $filename);
            return $filePath;
        } catch (\Exception $e) {
            Log::error('PDF generation failed: ' . $e->getMessage());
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
            Log::error('Failed to sync PDF to public: ' . $e->getMessage());
        }
    }

    public static function deletePDF($path)
    {
        try {
            Storage::disk('public')->delete($path);
            
            $publicPath = public_path('storage/' . $path);
            if (file_exists($publicPath)) {
                unlink($publicPath);
            }
            
            return true;
        } catch (\Exception $e) {
            Log::error('PDF deletion failed: ' . $e->getMessage());
            return false;
        }
    }
}
