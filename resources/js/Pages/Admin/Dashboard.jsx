import AdminLayout from '../../Layouts/AdminLayout';

const STAT_COLORS = {
    green:  { bg: 'rgba(74,124,74,0.15)',    border: 'rgba(74,124,74,0.3)',    text: '#8fbc8f' },
    blue:   { bg: 'rgba(122,184,212,0.1)',   border: 'rgba(122,184,212,0.25)', text: '#7ab8d4' },
    purple: { bg: 'rgba(184,164,212,0.1)',   border: 'rgba(184,164,212,0.25)', text: '#b8a4d4' },
    red:    { bg: 'rgba(224,112,112,0.1)',   border: 'rgba(224,112,112,0.25)', text: '#e07070' },
};

const STATUS_COLORS = {
    pending:   { bg: 'rgba(200,169,110,0.15)', text: '#c8a96e' },
    paid:      { bg: 'rgba(74,124,74,0.15)',   text: '#8fbc8f' },
    shipped:   { bg: 'rgba(122,184,212,0.15)', text: '#7ab8d4' },
    completed: { bg: 'rgba(74,124,74,0.25)',   text: '#8fbc8f' },
    cancelled: { bg: 'rgba(224,112,112,0.15)', text: '#e07070' },
};

export default function AdminDashboard({ stats, lowStockProducts, recentOrders }) {
    const statCards = [
        { label: 'Total Sales',     value: `₱${Number(stats.totalSales).toLocaleString()}`,   color: 'green' },
        { label: 'Total Orders',    value: stats.totalOrders,                                   color: 'blue'  },
        { label: 'Total Customers', value: stats.totalCustomers,                                color: 'purple'},
        { label: 'Low Stock Items', value: stats.lowStockCount,                                 color: 'red'   },
    ];

    return (
        <AdminLayout title="Dashboard">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map(s => {
                    const c = STAT_COLORS[s.color];
                    return (
                        <div key={s.label} className="p-5 rounded-xl" style={{ background: c.bg, border: `0.5px solid ${c.border}` }}>
                            <p className="text-xs mb-2" style={{ color: '#9aaa90' }}>{s.label}</p>
                            <p className="text-2xl font-bold mb-1" style={{ color: c.text }}>{s.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Low stock alert */}
            {lowStockProducts.length > 0 && (
                <div className="p-5 rounded-xl mb-8" style={{ background: 'rgba(224,112,112,0.08)', border: '0.5px solid rgba(224,112,112,0.25)' }}>
                    <h3 className="text-sm font-semibold mb-3" style={{ color: '#e07070' }}>⚠ Low Stock Alert</h3>
                    <div className="space-y-2">
                        {lowStockProducts.map(p => (
                            <div key={p.id} className="flex justify-between text-sm">
                                <span style={{ color: '#f5f0e8' }}>{p.name}</span>
                                <span style={{ color: '#e07070' }}>Only {p.stock} left</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent Orders */}
            <div className="rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
                <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <h3 className="text-sm font-semibold" style={{ color: '#f5f0e8' }}>Recent Orders</h3>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(0,0,0,0.15)' }}>
                            {['Order #', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                                <th key={h} style={{ padding: '10px 20px', textAlign: 'left', fontSize: 11, fontWeight: 500, letterSpacing: '0.6px', textTransform: 'uppercase', color: '#9aaa90' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.map(order => {
                            const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
                            return (
                                <tr key={order.id} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '13px 20px', fontSize: 13, color: '#8fbc8f', fontWeight: 500 }}>{order.order_number}</td>
                                    <td style={{ padding: '13px 20px', fontSize: 13, color: '#f5f0e8' }}>{order.customer}</td>
                                    <td style={{ padding: '13px 20px', fontSize: 13, color: '#9aaa90' }}>₱{Number(order.total).toLocaleString()}</td>
                                    <td style={{ padding: '13px 20px' }}>
                                        <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: sc.bg, color: sc.text }}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </td>
                                    <td style={{ padding: '13px 20px', fontSize: 12, color: '#9aaa90' }}>{order.created_at}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}