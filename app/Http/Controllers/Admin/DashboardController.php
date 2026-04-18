<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $now = Carbon::now();
        $weekStart = $now->copy()->startOfWeek();
        $weekEnd = $now->copy()->endOfWeek();
        $monthStart = $now->copy()->startOfMonth();
        $monthEnd = $now->copy()->endOfMonth();
        
        // Overall Stats
        $totalSales     = Order::whereIn('status', ['paid','shipped','completed'])->sum('total');
        $totalOrders    = Order::count();
        $totalCustomers = User::where('is_admin', false)->count();
        $lowStock       = Product::where('stock', '>', 0)->where('stock', '<=', 5)->get()
            ->map(fn($p) => array_merge($p->toArray(), ['image_url' => $p->image_url]));

        // Weekly Performance
        $weeklySales = Order::whereBetween('created_at', [$weekStart, $weekEnd])
            ->whereIn('status', ['paid','shipped','completed'])
            ->sum('total');
        $weeklyOrders = Order::whereBetween('created_at', [$weekStart, $weekEnd])->count();
        $weeklyCustomers = Order::whereBetween('created_at', [$weekStart, $weekEnd])
            ->pluck('user_id')->unique()->count();

        // Monthly Performance
        $monthlySales = Order::whereBetween('created_at', [$monthStart, $monthEnd])
            ->whereIn('status', ['paid','shipped','completed'])
            ->sum('total');
        $monthlyOrders = Order::whereBetween('created_at', [$monthStart, $monthEnd])->count();
        $monthlyCustomers = Order::whereBetween('created_at', [$monthStart, $monthEnd])
            ->pluck('user_id')->unique()->count();

        // Recent Orders
        $recentOrders = Order::with('user')->latest()->limit(10)->get()->map(function ($o) {
            return [
                'id'           => $o->id,
                'order_number' => $o->order_number,
                'customer'     => $o->user->name,
                'total'        => $o->total,
                'status'       => $o->status,
                'created_at'   => $o->created_at->format('M d, Y'),
            ];
        });

        // Sales by Month for Chart
        $salesByMonth = Order::selectRaw('MONTH(created_at) as month, SUM(total) as total, COUNT(*) as orders')
            ->whereYear('created_at', now()->year)
            ->whereIn('status', ['paid','shipped','completed'])
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        // Recent Activity
        $recentActivity = [
            'newOrders' => Order::where('created_at', '>=', $now->copy()->subDays(7))->count(),
            'newCustomers' => User::where('created_at', '>=', $now->copy()->subDays(7))
                ->where('is_admin', false)->count(),
            'revenue' => Order::where('created_at', '>=', $now->copy()->subDays(7))
                ->whereIn('status', ['paid','shipped','completed'])
                ->sum('total'),
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalSales'     => $totalSales,
                'totalOrders'    => $totalOrders,
                'totalCustomers' => $totalCustomers,
                'lowStockCount'  => $lowStock->count(),
            ],
            'weeklyStats' => [
                'sales' => $weeklySales,
                'orders' => $weeklyOrders,
                'customers' => $weeklyCustomers,
                'period' => $weekStart->format('M d') . ' - ' . $weekEnd->format('M d'),
            ],
            'monthlyStats' => [
                'sales' => $monthlySales,
                'orders' => $monthlyOrders,
                'customers' => $monthlyCustomers,
                'period' => $monthStart->format('F Y'),
            ],
            'lowStockProducts' => $lowStock,
            'recentOrders'     => $recentOrders,
            'salesByMonth'     => $salesByMonth,
            'recentActivity'   => $recentActivity,
        ]);
    }
}