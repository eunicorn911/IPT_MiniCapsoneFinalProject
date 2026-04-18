import { Link, router } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import ButtonLink from '../../Components/ButtonLink';

export default function CartIndex({ items, subtotal, shippingFee, total }) {
    const update = (id, qty) => router.patch(`/cart/${id}`, { quantity: qty }, { preserveScroll: true });
    const remove = (id)      => router.delete(`/cart/${id}`, { preserveScroll: true });

    if (items.length === 0) {
        return (
            <MainLayout>
                <div className="max-w-xl mx-auto px-6 py-24 text-center min-h-screen">
                    <div className="p-12 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <div className="text-6xl mb-4">🛒</div>
                        <h2 className="text-xl font-semibold mb-2" style={{ color: '#f5f0e8' }}>Your Cart is Empty</h2>
                        <p className="text-sm mb-8" style={{ color: '#9aaa90' }}>Add some matcha products to get started.</p>
                        <Link href="/shop" className="inline-block px-8 py-3 rounded-xl font-medium text-sm bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all"
                        >Shop Now</Link>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto px-6 py-12 min-h-screen">
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {items.map(item => (
                            <div key={item.product_id} className="flex gap-5 p-5 rounded-2xl"
                                style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                                <div className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center text-3xl overflow-hidden"
                                    style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)' }}>
                                    {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" /> : '🍵'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-sm mb-1" style={{ color: '#f5f0e8' }}>{item.name}</h3>
                                    <p className="text-sm mb-3" style={{ color: '#8fbc8f' }}>₱{item.price.toLocaleString()}</p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center rounded-lg" style={{ border: '0.5px solid rgba(255,255,255,0.12)' }}>
                                            <button onClick={() => item.quantity > 1 ? update(item.product_id, item.quantity - 1) : remove(item.product_id)}
                                                className="w-8 h-8 flex items-center justify-center"
                                                style={{ color: '#f5f0e8', background: 'none', border: 'none', cursor: 'pointer' }}>−</button>
                                            <span className="w-8 text-center text-sm" style={{ color: '#f5f0e8' }}>{item.quantity}</span>
                                            <button onClick={() => update(item.product_id, item.quantity + 1)}
                                                disabled={item.quantity >= item.stock}
                                                className="w-8 h-8 flex items-center justify-center"
                                                style={{ color: '#f5f0e8', background: 'none', border: 'none', cursor: 'pointer' }}>+</button>
                                        </div>
                                        <button onClick={() => remove(item.product_id)}
                                            className="text-xs px-3 py-1.5 rounded-lg"
                                            style={{ background: 'rgba(224,112,112,0.1)', border: '0.5px solid rgba(224,112,112,0.3)', color: '#e07070', cursor: 'pointer' }}>
                                            Remove
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <p className="font-semibold" style={{ color: '#f5f0e8' }}>₱{item.subtotal.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="p-6 rounded-2xl h-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                        <h3 className="text-lg font-semibold mb-5" style={{ color: '#f5f0e8' }}>Order Summary</h3>
                        <div className="space-y-3 mb-5">
                            <div className="flex justify-between text-sm">
                                <span style={{ color: '#9aaa90' }}>Subtotal</span>
                                <span style={{ color: '#f5f0e8' }}>₱{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span style={{ color: '#9aaa90' }}>Shipping Fee</span>
                                <span style={{ color: '#f5f0e8' }}>₱{shippingFee.toLocaleString()}</span>
                            </div>
                            <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                            <div className="flex justify-between font-bold">
                                <span style={{ color: '#f5f0e8' }}>Total</span>
                                <span style={{ color: '#8fbc8f' }}>₱{total.toLocaleString()}</span>
                            </div>
                        </div>
                        <Link href="/checkout" className="block text-center py-3.5 rounded-xl font-semibold text-sm bg-green-700 hover:bg-green-600 active:bg-green-800 text-white border border-transparent transition-all"
                        >
                            Proceed to Checkout
                        </Link>
                        <Link href="/shop" className="block text-center mt-3 text-sm text-green-600 hover:text-green-500">Continue Shopping</Link>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}