<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportsController extends Controller
{
    public function index(Request $request)
    {
        // Get date ranges with optional filters
        $now = Carbon::now();
        $period = $request->get('period', 'current'); // current, last_week, last_month, custom
        
        if ($period === 'last_week') {
            $weekStart = $now->copy()->subWeek()->startOfWeek();
            $weekEnd = $now->copy()->subWeek()->endOfWeek();
            $monthStart = $now->copy()->subMonth()->startOfMonth();
            $monthEnd = $now->copy()->subMonth()->endOfMonth();
        } elseif ($period === 'last_month') {
            $weekStart = $now->copy()->subMonth()->startOfWeek();
            $weekEnd = $now->copy()->subMonth()->endOfWeek();
            $monthStart = $now->copy()->subMonth()->startOfMonth();
            $monthEnd = $now->copy()->subMonth()->endOfMonth();
        } else {
            $weekStart = $now->copy()->startOfWeek();
            $weekEnd = $now->copy()->endOfWeek();
            $monthStart = $now->copy()->startOfMonth();
            $monthEnd = $now->copy()->endOfMonth();
        }
        
        // Weekly Data
        $weeklyOrders = Order::whereBetween('created_at', [$weekStart, $weekEnd])->get();
        $weeklySales = $weeklyOrders->sum('total');
        $weeklyOrdersCount = $weeklyOrders->count();
        $weeklyCustomers = $weeklyOrders->pluck('user_id')->unique()->count();
        
        // Monthly Data
        $monthlyOrders = Order::whereBetween('created_at', [$monthStart, $monthEnd])->get();
        $monthlySales = $monthlyOrders->sum('total');
        $monthlyOrdersCount = $monthlyOrders->count();
        $monthlyCustomers = $monthlyOrders->pluck('user_id')->unique()->count();
        
        // Daily sales for the week (chart data)
        $dailySales = [];
        for ($date = $weekStart->copy(); $date <= $weekEnd; $date->addDay()) {
            $daySales = Order::whereDate('created_at', $date->format('Y-m-d'))->sum('total');
            $dailySales[] = [
                'date' => $date->format('M d'),
                'sales' => $daySales,
                'orders' => Order::whereDate('created_at', $date->format('Y-m-d'))->count()
            ];
        }
        
        // Monthly sales for the year (chart data)
        $monthlySalesData = [];
        for ($month = 1; $month <= 12; $month++) {
            $monthSales = Order::whereYear('created_at', $now->year)
                ->whereMonth('created_at', $month)
                ->sum('total');
            $monthlySalesData[] = [
                'month' => Carbon::create($now->year, $month, 1)->format('M'),
                'sales' => $monthSales,
                'orders' => Order::whereYear('created_at', $now->year)
                    ->whereMonth('created_at', $month)
                    ->count()
            ];
        }
        
        // Top Products (monthly)
        $topProducts = Order::whereBetween('created_at', [$monthStart, $monthEnd])
            ->get()
            ->flatMap(function($order) {
                $items = $order->items ?? [];
                return collect($items)->map(function($item) {
                    return [
                        'name' => $item['name'] ?? 'Unknown Product',
                        'quantity' => $item['quantity'] ?? 1,
                        'price' => ($item['price'] ?? 0) * ($item['quantity'] ?? 1)
                    ];
                });
            })
            ->groupBy('name')
            ->map(function($items) {
                return [
                    'name' => $items->first()['name'],
                    'quantity' => $items->sum('quantity'),
                    'revenue' => $items->sum('price')
                ];
            })
            ->sortByDesc('revenue')
            ->take(5)
            ->values();
        
        // Order Status Breakdown
        $orderStatuses = Order::selectRaw('status, COUNT(*) as count, SUM(total) as total')
            ->whereBetween('created_at', [$monthStart, $monthEnd])
            ->groupBy('status')
            ->get();
        
        // Low Stock Products
        $lowStockProducts = Product::where('stock', '>', 0)
            ->where('stock', '<=', 5)
            ->orderBy('stock')
            ->get()
            ->map(function($product) use ($monthStart, $monthEnd) {
                // Count how many times this product appears in orders this month
                $orderCount = Order::whereBetween('created_at', [$monthStart, $monthEnd])
                    ->where('items', 'like', '%"' . $product->name . '"%')
                    ->count();
                
                $product->order_items_count = $orderCount;
                return $product;
            });
        
        return Inertia::render('Admin/Reports/Index', [
            'weeklyStats' => [
                'sales' => $weeklySales,
                'orders' => $weeklyOrdersCount,
                'customers' => $weeklyCustomers,
                'avgOrderValue' => $weeklyOrdersCount > 0 ? round($weeklySales / $weeklyOrdersCount, 2) : 0,
                'period' => $weekStart->format('M d') . ' - ' . $weekEnd->format('M d')
            ],
            'monthlyStats' => [
                'sales' => $monthlySales,
                'orders' => $monthlyOrdersCount,
                'customers' => $monthlyCustomers,
                'avgOrderValue' => $monthlyOrdersCount > 0 ? round($monthlySales / $monthlyOrdersCount, 2) : 0,
                'period' => $monthStart->format('F Y')
            ],
            'dailySales' => $dailySales,
            'monthlySalesData' => $monthlySalesData,
            'topProducts' => $topProducts,
            'orderStatuses' => $orderStatuses,
            'lowStockProducts' => $lowStockProducts,
            'totalProducts' => Product::count(),
            'totalCustomers' => User::where('is_admin', false)->count(),
        ]);
    }
}
