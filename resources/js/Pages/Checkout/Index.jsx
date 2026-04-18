import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';

export default function CheckoutIndex({ items, subtotal, shippingFee, total, user }) {
    const { errors } = usePage().props;
    const [form, setForm] = useState({
        full_name: user?.name || '',
        phone: user?.phone || '',
        address: '',
        city: '',
        province: '',
        postal_code: '',
        payment_method: 'cod',
        notes: '',
    });
    const [loading, setLoading] = useState(false);

    const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

    const submit = (e) => {
        e.preventDefault();
        setLoading(true);
        router.post('/checkout', form, { onFinish: () => setLoading(false) });
    };

    const inputStyle = { background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f0e8', borderRadius: 8, padding: '10px 14px', width: '100%', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif' };
    const labelStyle = { display: 'block', fontSize: 12, fontWeight: 500, color: '#9aaa90', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' };
    const errorStyle = { color: '#e07070', fontSize: 12, marginTop: 4 };

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>Checkout</h1>

                <form onSubmit={submit}>
                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            {/* Shipping */}
                            <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                                <h2 className="text-base font-semibold mb-5" style={{ color: '#f5f0e8' }}>Shipping Information</h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        ['full_name', 'Full Name', 'text', 'Maria Santos'],
                                        ['phone', 'Phone Number', 'tel', '+63 917 000 0000'],
                                        ['address', 'Street Address', 'text', '123 Matcha Street'],
                                        ['city', 'City', 'text', 'Manila'],
                                        ['province', 'Province', 'text', 'Metro Manila'],
                                        ['postal_code', 'Postal Code', 'text', '1000'],
                                    ].map(([key, label, type, placeholder]) => (
                                        <div key={key} className={key === 'address' ? 'sm:col-span-2' : ''}>
                                            <label style={labelStyle}>{label}</label>
                                            <input type={type} placeholder={placeholder}
                                                value={form[key]} onChange={e => set(key, e.target.value)}
                                                style={inputStyle} required />
                                            {errors[key] && <p style={errorStyle}>{errors[key]}</p>}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                                <h2 className="text-base font-semibold mb-5" style={{ color: '#f5f0e8' }}>Payment Method</h2>
                                <div className="space-y-3">
                                    {[
                                        ['cod', 'Cash on Delivery', 'Pay when your order arrives.'],
                                        ['bank_transfer', 'Bank Transfer', 'We will send payment details via email.'],
                                    ].map(([value, label, desc]) => (
                                        <label key={value} className="flex items-start gap-4 p-4 rounded-xl cursor-pointer"
                                            style={{ border: `0.5px solid ${form.payment_method === value ? 'rgba(74,124,74,0.5)' : 'rgba(255,255,255,0.1)'}`, background: form.payment_method === value ? 'rgba(74,124,74,0.08)' : 'transparent' }}>
                                            <input type="radio" name="payment" value={value}
                                                checked={form.payment_method === value}
                                                onChange={() => set('payment_method', value)}
                                                style={{ marginTop: 2 }} />
                                            <div>
                                                <p className="text-sm font-medium" style={{ color: '#f5f0e8' }}>{label}</p>
                                                <p className="text-xs mt-0.5" style={{ color: '#9aaa90' }}>{desc}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                                <h2 className="text-base font-semibold mb-4" style={{ color: '#f5f0e8' }}>Order Notes (Optional)</h2>
                                <textarea rows={3} placeholder="Any special instructions..."
                                    value={form.notes} onChange={e => set('notes', e.target.value)}
                                    style={{ ...inputStyle, resize: 'none' }} />
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="p-6 rounded-2xl h-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', position: 'sticky', top: 80 }}>
                            <h3 className="text-base font-semibold mb-5" style={{ color: '#f5f0e8' }}>Order Summary</h3>
                            <div className="space-y-3 mb-5">
                                {items.map(item => (
                                    <div key={item.product_id} className="flex justify-between text-sm gap-3">
                                        <span className="truncate" style={{ color: '#9aaa90' }}>{item.name} ×{item.quantity}</span>
                                        <span className="flex-shrink-0" style={{ color: '#f5f0e8' }}>₱{item.subtotal.toLocaleString()}</span>
                                    </div>
                                ))}
                                <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: '#9aaa90' }}>Subtotal</span>
                                    <span style={{ color: '#f5f0e8' }}>₱{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: '#9aaa90' }}>Shipping</span>
                                    <span style={{ color: '#f5f0e8' }}>₱{shippingFee.toLocaleString()}</span>
                                </div>
                                <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                                <div className="flex justify-between font-bold">
                                    <span style={{ color: '#f5f0e8' }}>Total</span>
                                    <span style={{ color: '#8fbc8f' }}>₱{total.toLocaleString()}</span>
                                </div>
                            </div>
                            <button type="submit" disabled={loading}
                                className="w-full py-4 rounded-xl font-semibold text-sm bg-green-700 hover:bg-green-600 active:bg-green-800 text-white border border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Placing Order…' : 'Place Order'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </MainLayout>
    );
}
