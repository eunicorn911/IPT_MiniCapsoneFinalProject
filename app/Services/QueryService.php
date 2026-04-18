<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Order;
use App\Models\User;
use App\Models\Review;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class QueryService
{
    public static function getTopSellingProducts($limit = 10)
    {
        return Product::select('products.*', DB::raw('SUM(order_items.quantity) as total_sold'))
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.status', 'completed')
            ->groupBy('products.id')
            ->orderBy('total_sold', 'desc')
            ->limit($limit)
            ->get();
    }

    public static function getCustomerLifetimeValue($userId = null)
    {
        return Order::select(
                'user_id',
                DB::raw('SUM(total) as lifetime_value'),
                DB::raw('COUNT(*) as total_orders'),
                DB::raw('AVG(total) as avg_order_value')
            )
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->where('status', 'completed')
            ->groupBy('user_id')
            ->orderBy('lifetime_value', 'desc')
            ->get();
    }

    public static function getProductAnalytics($productId)
    {
        return Product::select(
                'products.*',
                DB::raw('COUNT(DISTINCT orders.id) as total_orders'),
                DB::raw('SUM(order_items.quantity) as total_quantity_sold'),
                DB::raw('AVG(reviews.rating) as avg_rating'),
                DB::raw('COUNT(reviews.id) as total_reviews')
            )
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', 'order_items.order_id', '=', 'orders.id')
            ->leftJoin('reviews', 'products.id', '=', 'reviews.product_id')
            ->where('products.id', $productId)
            ->groupBy('products.id')
            ->first();
    }

    public static function getSalesByCategory($startDate = null, $endDate = null)
    {
        $query = Order::select(
                'categories.name as category',
                DB::raw('SUM(order_items.quantity * order_items.price) as category_sales'),
                DB::raw('COUNT(DISTINCT orders.id) as order_count')
            )
            ->join('order_items', 'orders.id', '=', 'order_items.order_id')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->join('categories', 'products.category', '=', 'categories.name')
            ->where('orders.status', 'completed');

        if ($startDate) {
            $query->whereDate('orders.created_at', '>=', $startDate);
        }

        if ($endDate) {
            $query->whereDate('orders.created_at', '<=', $endDate);
        }

        return $query->groupBy('categories.name')
            ->orderBy('category_sales', 'desc')
            ->get();
    }

    public static function getMonthlySales($year = null)
    {
        return Order::select(
                DB::raw('MONTH(created_at) as month'),
                DB::raw('YEAR(created_at) as year'),
                DB::raw('SUM(total) as monthly_sales'),
                DB::raw('COUNT(*) as order_count')
            )
            ->when($year, function ($query, $year) {
                return $query->whereYear('created_at', $year);
            })
            ->where('status', 'completed')
            ->groupBy(DB::raw('YEAR(created_at), MONTH(created_at)'))
            ->orderBy(DB::raw('YEAR(created_at), MONTH(created_at)'))
            ->get();
    }

    public static function getLowStockProducts($threshold = 5)
    {
        return Product::where('stock', '<=', $threshold)
            ->where('is_available', true)
            ->orderBy('stock', 'asc')
            ->get();
    }

    public static function getCustomerSegmentation()
    {
        return User::select(
                'users.*',
                DB::raw('CASE 
                    WHEN orders.total > 5000 THEN "VIP"
                    WHEN orders.total > 1000 THEN "Premium"
                    WHEN orders.total > 500 THEN "Regular"
                    ELSE "New"
                END as segment
                '),
                DB::raw('SUM(orders.total) as lifetime_value'),
                DB::raw('COUNT(orders.id) as order_count')
            )
            ->leftJoin('orders', 'users.id', '=', 'orders.user_id')
            ->where('orders.status', 'completed')
            ->groupBy('users.id')
            ->orderBy('lifetime_value', 'desc')
            ->get();
    }

    public static function getProductPerformanceMetrics()
    {
        return Product::select(
                'products.*',
                DB::raw('COALESCE(SUM(order_items.quantity), 0) as total_sold'),
                DB::raw('COALESCE(AVG(reviews.rating), 0) as avg_rating'),
                DB::raw('COALESCE(COUNT(reviews.id), 0) as review_count'),
                DB::raw('COALESCE(SUM(orders.total), 0) as total_revenue')
            )
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', 'order_items.order_id', '=', 'orders.id')
            ->leftJoin('reviews', 'products.id', '=', 'reviews.product_id')
            ->where('orders.status', 'completed')
            ->groupBy('products.id')
            ->orderBy('total_revenue', 'desc')
            ->get();
    }

    public static function getAdvancedSearchResults($filters = [])
    {
        $query = Product::query();

        // Text search
        if (!empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('name', 'LIKE', '%' . $filters['search'] . '%')
                  ->orWhere('description', 'LIKE', '%' . $filters['search'] . '%')
                  ->orWhere('short_description', 'LIKE', '%' . $filters['search'] . '%');
            });
        }

        // Category filter
        if (!empty($filters['category'])) {
            $query->whereIn('category', (array) $filters['category']);
        }

        // Price range filter
        if (!empty($filters['min_price'])) {
            $query->where('price', '>=', $filters['min_price']);
        }
        if (!empty($filters['max_price'])) {
            $query->where('price', '<=', $filters['max_price']);
        }

        // Stock filter
        if (!empty($filters['in_stock'])) {
            $query->where('stock', '>', 0);
        }

        // Rating filter
        if (!empty($filters['min_rating'])) {
            $query->whereHas('reviews', function ($q) use ($filters) {
                $q->havingRaw('AVG(rating) >= ?', [$filters['min_rating']]);
            });
        }

        // Sort
        $sortBy = $filters['sort_by'] ?? 'created_at';
        $sortOrder = $filters['sort_order'] ?? 'desc';
        $query->orderBy($sortBy, $sortOrder);

        return $query->withCount('reviews')->get();
    }

    public static function getInventoryReport($groupBy = 'category')
    {
        return Product::select(
                'category',
                DB::raw('COUNT(*) as total_products'),
                DB::raw('SUM(stock) as total_stock'),
                DB::raw('SUM(CASE WHEN stock <= 5 THEN 1 ELSE 0 END) as low_stock_count'),
                DB::raw('AVG(price) as avg_price'),
                DB::raw('MIN(price) as min_price'),
                DB::raw('MAX(price) as max_price')
            )
            ->where('is_available', true)
            ->groupBy($groupBy)
            ->orderBy('category')
            ->get();
    }

    public static function getCustomerRetentionAnalysis()
    {
        return User::select(
                'users.*',
                DB::raw('DATEDIFF(DAY, MAX(orders.created_at), users.created_at) as days_to_first_order'),
                DB::raw('COUNT(DISTINCT orders.id) as total_orders'),
                DB::raw('SUM(CASE WHEN orders.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN 1 ELSE 0 END) as orders_last_30_days'),
                DB::raw('SUM(CASE WHEN orders.created_at >= DATE_SUB(NOW(), INTERVAL 90 DAY) THEN 1 ELSE 0 END) as orders_last_90_days')
            )
            ->leftJoin('orders', 'users.id', '=', 'orders.user_id')
            ->where('orders.status', 'completed')
            ->groupBy('users.id')
            ->havingRaw('total_orders > 0')
            ->get();
    }
}
