import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

const STATUSES = ['pending', 'paid', 'shipped', 'completed', 'cancelled'];

const STATUS_COLORS = {
    pending:   'rgba(200,169,110,0.15)',
    paid:      'rgba(74,124,74,0.15)',
    shipped:   'rgba(122,184,212,0.15)',
    completed: 'rgba(74,124,74,0.25)',
    cancelled: 'rgba(224,112,112,0.15)',
};

export default function AdminOrderShow({ order }) {
    const [status, setStatus] = useState(order.status);
    const [saving, setSaving] = useState(false);
    const addr = order.shipping_address;

    const save = () => {
        setSaving(true);
        router.patch(`/admin/orders/${order.id}/status`, { status }, { onFinish: () => setSaving(false) });
    };

    return (
        <AdminLayout title={`Order ${order.order_number}`}>
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Items */}
                    <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <h3 className="text-sm font-semibold mb-4" style={{ color: '#f5f0e8' }}>Order Items</h3>
                        <div className="space-y-3">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between text-sm py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                                    <span style={{ color: '#9aaa90' }}>{item.name} ×{item.quantity}</span>
                                    <span style={{ color: '#f5f0e8' }}>₱{Number(item.subtotal).toLocaleString()}</span>
                                </div>
                            ))}
                            <div className="flex justify-between text-sm pt-1">
                                <span style={{ color: '#9aaa90' }}>Shipping Fee</span>
                                <span style={{ color: '#f5f0e8' }}>₱{Number(order.shipping_fee).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between font-bold">
                                <span style={{ color: '#f5f0e8' }}>Total</span>
                                <span style={{ color: '#8fbc8f' }}>₱{Number(order.total).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Shipping */}
                    <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <h3 className="text-sm font-semibold mb-4" style={{ color: '#f5f0e8' }}>Shipping Address</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            {[
                                ['Name', addr.full_name],
                                ['Phone', addr.phone],
                                ['Address', addr.address],
                                ['City', addr.city],
                                ['Province', addr.province],
                                ['Postal Code', addr.postal_code],
                            ].map(([label, value]) => (
                                <div key={label}>
                                    <p style={{ color: '#9aaa90', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 3 }}>{label}</p>
                                    <p style={{ color: '#f5f0e8' }}>{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9aaa90' }}>Customer</p>
                        <p className="text-sm font-semibold mb-1" style={{ color: '#f5f0e8' }}>{order.user?.name}</p>
                        <p className="text-xs" style={{ color: '#9aaa90' }}>{order.user?.email}</p>
                    </div>

                    <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#9aaa90' }}>Update Status</p>
                        <select value={status} onChange={e => setStatus(e.target.value)}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, fontSize: 13, background: STATUS_COLORS[status] || 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f0e8', outline: 'none', marginBottom: 12, fontFamily: 'DM Sans, sans-serif' }}>
                            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                        <button onClick={save} disabled={saving} style={{ width: '100%', padding: '11px', borderRadius: 8, background: '#4a7c4a', border: 'none', color: '#f5f0e8', fontWeight: 500, cursor: 'pointer', fontSize: 13 }}>
                            {saving ? 'Saving…' : 'Update Status'}
                        </button>
                    </div>

                    <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#9aaa90' }}>Payment</p>
                        <p className="text-sm" style={{ color: '#f5f0e8' }}>{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</p>
                    </div>

                    {order.notes && (
                        <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#9aaa90' }}>Notes</p>
                            <p className="text-sm" style={{ color: '#f5f0e8' }}>{order.notes}</p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}