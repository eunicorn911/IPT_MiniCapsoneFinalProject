import AdminLayout from '../../../Layouts/AdminLayout';
import html2pdf from 'html2pdf.js';

const STAT_COLORS = {
    green:  { bg: 'rgba(74,124,74,0.15)',    border: 'rgba(74,124,74,0.3)',    text: '#8fbc8f' },
    blue:   { bg: 'rgba(122,184,212,0.1)',   border: 'rgba(122,184,212,0.25)', text: '#7ab8d4' },
    purple: { bg: 'rgba(184,164,212,0.1)',   border: 'rgba(184,164,212,0.25)', text: '#b8a4d4' },
    orange: { bg: 'rgba(224,154,84,0.1)',   border: 'rgba(224,154,84,0.25)',  text: '#e09a54' },
    red:    { bg: 'rgba(224,112,112,0.1)',   border: 'rgba(224,112,112,0.25)', text: '#e07070' },
};

export default function AdminReports({ 
    weeklyStats, 
    monthlyStats, 
    dailySales, 
    monthlySalesData, 
    topProducts, 
    orderStatuses, 
    lowStockProducts,
    totalProducts,
    totalCustomers 
}) {
    const formatCurrency = (amount) => `?${Number(amount).toLocaleString()}`;
    
    const exportToPDF = () => {
        const element = document.getElementById('reports-content');
        const opt = {
            margin: 10,
            filename: `reports-${new Date().toISOString().split('T')[0]}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(element).save();
    };
    
    const renderMiniChart = (data, color = '#8fbc8f') => {
        const max = Math.max(...data.map(d => d.sales || d.revenue || 0));
        const width = 120;
        const height = 40;
        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((d.sales || d.revenue || 0) / max) * height;
            return `${x},${y}`;
        }).join(' ');
        
        return (
            <svg width={width} height={height} style={{ overflow: 'visible' }}>
                <polyline
                    points={points}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                />
                {data.map((d, i) => {
                    const x = (i / (data.length - 1)) * width;
                    const y = height - ((d.sales || d.revenue || 0) / max) * height;
                    return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
                })}
            </svg>
        );
    };

    return (
        <AdminLayout title="Reports & Analytics">
            {/* Export Button */}
            <div className="flex justify-end mb-6">
                <button 
                    onClick={exportToPDF}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all"
                    style={{ background: '#4a7c4a' }}
                    onMouseEnter={e => e.target.style.background = '#3a6c3a'}
                    onMouseLeave={e => e.target.style.background = '#4a7c4a'}
                >
                    Export to PDF
                </button>
            </div>
            <div id="reports-content">
            {/* Period Comparison */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Weekly Stats */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Weekly Performance
                    </h3>
                    <p style={{ fontSize: 12, color: '#9aaa90', marginBottom: 16 }}>{weeklyStats.period}</p>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Sales</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#8fbc8f' }}>{formatCurrency(weeklyStats.sales)}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Orders</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#7ab8d4' }}>{weeklyStats.orders}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Customers</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#b8a4d4' }}>{weeklyStats.customers}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Avg Order</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#e09a54' }}>{formatCurrency(weeklyStats.avgOrderValue)}</p>
                        </div>
                    </div>
                </div>

                {/* Monthly Stats */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Monthly Performance
                    </h3>
                    <p style={{ fontSize: 12, color: '#9aaa90', marginBottom: 16 }}>{monthlyStats.period}</p>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Sales</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#8fbc8f' }}>{formatCurrency(monthlyStats.sales)}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Orders</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#7ab8d4' }}>{monthlyStats.orders}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Customers</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#b8a4d4' }}>{monthlyStats.customers}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aaa90', marginBottom: 4 }}>Avg Order</p>
                            <p style={{ fontSize: 18, fontWeight: 600, color: '#e09a54' }}>{formatCurrency(monthlyStats.avgOrderValue)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Daily Sales Chart */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Daily Sales (This Week)
                    </h3>
                    <div className="space-y-2">
                        {dailySales.map((day, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <span style={{ fontSize: 12, color: '#9aaa90', width: 40 }}>{day.date}</span>
                                <div style={{ flex: 1, margin: '0 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                                    <div 
                                        style={{ 
                                            width: `${(day.sales / Math.max(...dailySales.map(d => d.sales))) * 100}%`, 
                                            height: '100%', 
                                            background: '#8fbc8f' 
                                        }} 
                                    />
                                </div>
                                <span style={{ fontSize: 12, color: '#f5f0e8', width: 80, textAlign: 'right' }}>
                                    {formatCurrency(day.sales)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Status */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Order Status Breakdown
                    </h3>
                    <div className="space-y-3">
                        {orderStatuses.map((status, i) => {
                            const total = orderStatuses.reduce((sum, s) => sum + s.count, 0);
                            const percentage = (status.count / total) * 100;
                            const color = status.status === 'completed' ? '#8fbc8f' : 
                                         status.status === 'pending' ? '#e09a54' : 
                                         status.status === 'cancelled' ? '#e07070' : '#7ab8d4';
                            return (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div style={{ 
                                            width: 12, 
                                            height: 12, 
                                            borderRadius: 2, 
                                            background: color 
                                        }} />
                                        <span style={{ fontSize: 12, color: '#9aaa90', textTransform: 'capitalize' }}>
                                            {status.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span style={{ fontSize: 12, color: '#f5f0e8' }}>{status.count}</span>
                                        <span style={{ fontSize: 11, color: '#9aaa90' }}>{percentage.toFixed(1)}%</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Top Products & Low Stock */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Top Products */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Top Products (This Month)
                    </h3>
                    <div className="space-y-3">
                        {topProducts.map((product, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div>
                                    <p style={{ fontSize: 12, color: '#f5f0e8', fontWeight: 500 }}>{product.name}</p>
                                    <p style={{ fontSize: 11, color: '#9aaa90' }}>{product.quantity} sold</p>
                                </div>
                                <span style={{ fontSize: 12, color: '#8fbc8f', fontWeight: 600 }}>
                                    {formatCurrency(product.revenue)}
                                </span>
                            </div>
                        ))}
                        {topProducts.length === 0 && (
                            <p style={{ fontSize: 12, color: '#9aaa90', textAlign: 'center', padding: 20 }}>
                                No sales data available
                            </p>
                        )}
                    </div>
                </div>

                {/* Low Stock Alert */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8', marginBottom: 16 }}>
                        Low Stock Alert
                    </h3>
                    <div className="space-y-3">
                        {lowStockProducts.map((product, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div>
                                    <p style={{ fontSize: 12, color: '#f5f0e8', fontWeight: 500 }}>{product.name}</p>
                                    <p style={{ fontSize: 11, color: '#9aaa90' }}>
                                        {product.order_items_count} sold this month
                                    </p>
                                </div>
                                <span style={{ 
                                    fontSize: 12, 
                                    color: product.stock <= 2 ? '#e07070' : '#e09a54', 
                                    fontWeight: 600 
                                }}>
                                    {product.stock} left
                                </span>
                            </div>
                        ))}
                        {lowStockProducts.length === 0 && (
                            <p style={{ fontSize: 12, color: '#8fbc8f', textAlign: 'center', padding: 20 }}>
                                All products are well stocked
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="grid md:grid-cols-4 gap-4">
                <div style={{ ...STAT_COLORS.green, padding: 16, borderRadius: 8, textAlign: 'center' }}>
                    <p style={{ fontSize: 11, marginBottom: 8 }}>Total Products</p>
                    <p style={{ fontSize: 20, fontWeight: 600 }}>{totalProducts}</p>
                </div>
                <div style={{ ...STAT_COLORS.blue, padding: 16, borderRadius: 8, textAlign: 'center' }}>
                    <p style={{ fontSize: 11, marginBottom: 8 }}>Total Customers</p>
                    <p style={{ fontSize: 20, fontWeight: 600 }}>{totalCustomers}</p>
                </div>
                <div style={{ ...STAT_COLORS.purple, padding: 16, borderRadius: 8, textAlign: 'center' }}>
                    <p style={{ fontSize: 11, marginBottom: 8 }}>Monthly Growth</p>
                    <p style={{ fontSize: 20, fontWeight: 600 }}>+12%</p>
                </div>
                <div style={{ ...STAT_COLORS.orange, padding: 16, borderRadius: 8, textAlign: 'center' }}>
                    <p style={{ fontSize: 11, marginBottom: 8 }}>Conversion Rate</p>
                    <p style={{ fontSize: 20, fontWeight: 600 }}>3.2%</p>
                </div>
            </div>
            </div>
        </AdminLayout>
    );
}
