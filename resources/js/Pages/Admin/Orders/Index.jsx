import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

const STATUS_COLORS = {
    pending:   { bg: 'rgba(200,169,110,0.15)', text: '#c8a96e' },
    paid:      { bg: 'rgba(74,124,74,0.15)',   text: '#8fbc8f' },
    shipped:   { bg: 'rgba(122,184,212,0.15)', text: '#7ab8d4' },
    completed: { bg: 'rgba(74,124,74,0.25)',   text: '#8fbc8f' },
    cancelled: { bg: 'rgba(224,112,112,0.15)', text: '#e07070' },
};

export default function AdminOrdersIndex({ orders, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const apply = (overrides = {}) => {
        router.get('/admin/orders', { search, status, ...overrides }, { preserveState: true });
    };

    return (
        <AdminLayout title="Order Management">
            <div className="flex flex-wrap gap-3 mb-6">
                <input type="text" placeholder="Search order number…" value={search}
                    onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && apply()}
                    style={{ flex: '1 1 200px', padding: '9px 12px', borderRadius: 8, fontSize: 13, background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f0e8', outline: 'none' }} />
                <select value={status} onChange={e => { setStatus(e.target.value); apply({ status: e.target.value }); }}
                    style={{ padding: '9px 12px', borderRadius: 8, fontSize: 13, background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f0e8', outline: 'none' }}>
                    <option value="">All Statuses</option>
                    {['pending','paid','shipped','completed','cancelled'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
                </select>
            </div>

            <div className="rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(0,0,0,0.2)' }}>
                            {['Order #', 'Customer', 'Total', 'Payment', 'Status', 'Date', 'Actions'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, letterSpacing: '0.6px', textTransform: 'uppercase', color: '#9aaa90' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {orders.data.map(order => {
                            const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
                            return (
                                <tr key={order.id} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#8fbc8f', fontWeight: 500 }}>{order.order_number}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#f5f0e8' }}>{order.user?.name}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#9aaa90' }}>₱{Number(order.total).toLocaleString()}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#9aaa90' }}>{order.payment_method === 'cod' ? 'COD' : 'Bank Transfer'}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: sc.bg, color: sc.text }}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#9aaa90' }}>{new Date(order.created_at).toLocaleDateString()}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <Link href={`/admin/orders/${order.id}`} className="px-3 py-1 rounded-md text-xs font-medium bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/50 transition-all no-underline inline-block">View</Link>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {orders.last_page > 1 && (
                <div className="flex gap-2 mt-5">
                    {orders.links.map((l, i) => (
                        <button key={i} onClick={() => l.url && router.visit(l.url)}
                            dangerouslySetInnerHTML={{ __html: l.label }}
                            style={{ padding: '6px 14px', borderRadius: 6, fontSize: 13, cursor: l.url ? 'pointer' : 'default', background: l.active ? '#4a7c4a' : 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.08)', color: l.active ? '#f5f0e8' : '#9aaa90', opacity: l.url ? 1 : 0.4 }} />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
