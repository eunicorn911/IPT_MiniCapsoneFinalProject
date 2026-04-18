import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import ButtonLink from '../../Components/ButtonLink';

export default function OrderShow({ order }) {
    const [updating, setUpdating] = useState(false);
    const [qrCodeUrl, setQrCodeUrl] = useState(null);

    const handleStatusUpdate = (status) => {
        setUpdating(true);
        router.patch(`/orders/${order.id}/status`, { status }, {
            onSuccess: () => setUpdating(false),
            onFinish: () => setUpdating(false)
        });
    };

    const generateOrderQR = (order) => {
        router.post('/orders/generate-qr', { order_id: order.id }, {
            onSuccess: (page) => {
                console.log('QR code generated for order:', order.order_number);
                if (page.props.flash?.qr_code_url) {
                    setQrCodeUrl(page.props.flash.qr_code_url);
                    alert('QR code generated successfully! You can now scan it for order tracking.');
                }
            },
            onError: (errors) => {
                console.error('QR code generation failed:', errors);
                alert('Failed to generate QR code: ' + JSON.stringify(errors));
            }
        });
    };
    const statusColor = (status) => {
        const colors = {
            pending: 'text-yellow-600',
            paid: 'text-blue-600',
            shipped: 'text-purple-600',
            completed: 'text-green-600',
            cancelled: 'text-red-600',
        };
        return colors[status] || 'text-gray-600';
    };

    const statusBadge = (status) => {
        const badges = {
            pending: { text: 'Pending', color: 'rgba(200,169,110,0.15)', border: 'rgba(200,169,110,0.3)', textColor: '#c8a96e' },
            paid: { text: 'Paid', color: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)', textColor: '#3b82f6' },
            shipped: { text: 'Shipped', color: 'rgba(147,51,234,0.15)', border: 'rgba(147,51,234,0.3)', textColor: '#9333ea' },
            completed: { text: 'Completed', color: 'rgba(74,124,74,0.15)', border: 'rgba(74,124,74,0.3)', textColor: '#4a7c4a' },
            received: { text: 'Received', color: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.3)', textColor: '#22c55e' },
            cancelled: { text: 'Cancelled', color: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.3)', textColor: '#ef4444' },
        };
        const badge = badges[status] || badges.pending;
        return badge;
    };

    const addr = order.shipping_address;

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto px-6 py-12 min-h-screen">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/orders" className="inline-flex items-center text-sm mb-4" style={{ color: '#9aaa90' }}>
                        <span className="mr-2">{'<- Back to Orders'}</span>
                    </Link>
                    <h1 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Order Details
                    </h1>
                </div>

                {/* Order Info */}
                <div className="p-6 rounded-2xl mb-6" style={{ background: 'rgba(74,124,74,0.08)', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9aaa90' }}>Order Number</p>
                            <p className="text-xl font-bold" style={{ color: '#8fbc8f' }}>{order.order_number}</p>
                        </div>
                        <span className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
                            style={{ 
                                background: statusBadge(order.status).color, 
                                border: statusBadge(order.status).border, 
                                color: statusBadge(order.status).textColor 
                            }}>
                            {statusBadge(order.status).text}
                        </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p style={{ color: '#9aaa90' }}>Order Date</p>
                            <p style={{ color: '#f5f0e8' }}>
                                {new Date(order.created_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </p>
                        </div>
                        <div>
                            <p style={{ color: '#9aaa90' }}>Payment Method</p>
                            <p style={{ color: '#f5f0e8' }}>
                                {order.payment_method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Items */}
                    <div className="md:col-span-2">
                        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                            <h2 className="text-base font-semibold mb-4" style={{ color: '#f5f0e8' }}>Items Ordered</h2>
                            <div className="space-y-4">
                                {order.items.map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                        <div className="w-16 h-16 rounded-lg overflow-hidden" style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)' }}>
                                            {item.image_url ? (
                                                <img 
                                                    src={item.image_url} 
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                        e.target.parentElement.innerHTML = '<div class=\"w-full h-full flex items-center justify-center text-2xl\">Matcha</div>';
                                                    }}
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-2xl">Matcha</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-sm" style={{ color: '#f5f0e8' }}>{item.name}</p>
                                            <p className="text-xs" style={{ color: '#9aaa90' }}>Quantity: {item.quantity}</p>
                                        </div>
                                        <p className="font-medium text-sm" style={{ color: '#f5f0e8' }}>
                                            P{item.subtotal.toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="mt-6 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span style={{ color: '#9aaa90' }}>Subtotal</span>
                                        <span style={{ color: '#f5f0e8' }}>P{Number(order.subtotal).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span style={{ color: '#9aaa90' }}>Shipping Fee</span>
                                        <span style={{ color: '#f5f0e8' }}>P{Number(order.shipping_fee).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between font-bold pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                                        <span style={{ color: '#f5f0e8' }}>Total</span>
                                        <span style={{ color: '#8fbc8f' }}>P{Number(order.total).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                            <h2 className="text-base font-semibold mb-4" style={{ color: '#f5f0e8' }}>Shipping Address</h2>
                            <div className="space-y-2 text-sm">
                                <p style={{ color: '#f5f0e8' }}>{addr.name}</p>
                                <p style={{ color: '#9aaa90' }}>{addr.phone}</p>
                                <p style={{ color: '#9aaa90' }}>{addr.address}</p>
                                <p style={{ color: '#9aaa90' }}>{addr.city}, {addr.province}</p>
                                <p style={{ color: '#9aaa90' }}>{addr.postal_code}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* QR Code Section */}
                <div className="mt-8 p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                    <h2 className="text-base font-semibold mb-4" style={{ color: '#f5f0e8' }}>Order QR Code</h2>
                    <div className="flex flex-col md:flex-row gap-6 items-center">
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 bg-white rounded-lg p-2 flex items-center justify-center">
                                {qrCodeUrl ? (
                                    <img 
                                        src={qrCodeUrl} 
                                        alt="Order QR Code"
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center text-gray-500 text-xs text-center">
                                        <button 
                                            onClick={() => generateOrderQR(order)}
                                            className="text-xs text-gray-600 hover:text-gray-800 transition-colors"
                                        >
                                            Generate QR Code
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-medium mb-2" style={{ color: '#f5f0e8' }}>Scan for Order Tracking</h3>
                            <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>
                                Scan this QR code to quickly access your order details, track shipment, and contact customer service.
                            </p>
                            <div className="space-y-1 text-sm">
                                <p style={{ color: '#9aaa90' }}>Order #: <span style={{ color: '#f5f0e8' }}>{order.order_number}</span></p>
                                <p style={{ color: '#9aaa90' }}>Status: <span className={statusColor(order.status)}>{order.status}</span></p>
                                <p style={{ color: '#9aaa90' }}>Total: <span style={{ color: '#8fbc8f' }}>P{Number(order.total).toLocaleString()}</span></p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="/shop" variant="primary">
                        Continue Shopping
                    </ButtonLink>
                    
                    <button
                        onClick={() => generateOrderQR(order)}
                        className="px-6 py-2 rounded-lg text-sm font-medium transition-all"
                        style={{ 
                            background: 'rgba(139,69,19,0.2)', 
                            color: '#8B4513', 
                            border: '0.5px solid rgba(139,69,19,0.3)',
                            cursor: 'pointer'
                        }}
                    >
                        Generate Tracking QR Code
                    </button>
                    
                    {order.status === 'pending' && (
                        <>
                            <button
                                onClick={() => handleStatusUpdate('received')}
                                disabled={updating}
                                className="px-6 py-2 rounded-lg text-sm font-medium transition-all"
                                style={{ 
                                    background: updating ? 'rgba(74,124,74,0.5)' : '#4a7c4a', 
                                    color: '#f5f0e8', 
                                    border: 'none', 
                                    cursor: updating ? 'not-allowed' : 'pointer',
                                    opacity: updating ? 0.7 : 1
                                }}
                            >
                                {updating ? 'Updating...' : 'Mark as Received'}
                            </button>
                            
                            <button
                                onClick={() => handleStatusUpdate('cancelled')}
                                disabled={updating}
                                className="px-6 py-2 rounded-lg text-sm font-medium transition-all"
                                style={{ 
                                    background: updating ? 'rgba(239,68,68,0.5)' : '#ef4444', 
                                    color: '#f5f0e8', 
                                    border: 'none', 
                                    cursor: updating ? 'not-allowed' : 'pointer',
                                    opacity: updating ? 0.7 : 1
                                }}
                            >
                                {updating ? 'Updating...' : 'Cancel Order'}
                            </button>
                        </>
                    )}
                    
                    <ButtonLink href="/contact" variant="secondary">
                        Contact Support
                    </ButtonLink>
                </div>
            </div>
        </MainLayout>
    );
}
