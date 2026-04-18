import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';

export default function OrderConfirmation({ order }) {
    const [reviewMode, setReviewMode] = useState(null);
    const [reviews, setReviews] = useState({});
    const [submittingReview, setSubmittingReview] = useState(false);
    const [qrCodeUrl, setQrCodeUrl] = useState(null);
    const addr = order.shipping_address;

    const generateOrderQR = (order) => {
        router.post('/orders/generate-qr', { order_id: order.id }, {
            onSuccess: (page) => {
                console.log('QR code generated for order:', order.order_number);
                if (page.props.qr_code_url) {
                    setQrCodeUrl(page.props.qr_code_url);
                    alert('QR code generated successfully! You can now scan it for order tracking.');
                }
            },
            onError: (errors) => {
                console.error('QR code generation failed:', errors);
                alert('Failed to generate QR code: ' + JSON.stringify(errors));
            }
        });
    };

    return (
        <MainLayout>
            <div className="max-w-3xl mx-auto px-6 py-16">
                {/* Success banner */}
                <div className="text-center mb-10">
                    <div className="text-6xl mb-4">🎉</div>
                    <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Order Placed!
                    </h1>
                    <p className="text-base" style={{ color: '#9aaa90' }}>Thank you for your order. We'll notify you when it ships.</p>
                </div>

                <div className="p-6 rounded-2xl mb-6" style={{ background: 'rgba(74,124,74,0.08)', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9aaa90' }}>Order Number</p>
                            <p className="text-xl font-bold" style={{ color: '#8fbc8f' }}>{order.order_number}</p>
                        </div>
                        <span className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider"
                            style={{ background: 'rgba(200,169,110,0.15)', border: '0.5px solid rgba(200,169,110,0.3)', color: '#c8a96e' }}>
                            ⏳ Pending
                        </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p style={{ color: '#9aaa90' }}>Payment</p>
                            <p style={{ color: '#f5f0e8' }}>{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</p>
                        </div>
                        <div>
                            <p style={{ color: '#9aaa90' }}>Shipping to</p>
                            <p style={{ color: '#f5f0e8' }}>{addr.address}, {addr.city}, {addr.province}</p>
                        </div>
                    </div>
                </div>

                {/* Items */}
                <div className="p-6 rounded-2xl mb-6" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
                    <h2 className="text-base font-semibold mb-4" style={{ color: '#f5f0e8' }}>Items Ordered</h2>
                    <div className="space-y-3">
                        {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between text-sm">
                                <span style={{ color: '#9aaa90' }}>{item.name} ×{item.quantity}</span>
                                <span style={{ color: '#f5f0e8' }}>₱{item.subtotal.toLocaleString()}</span>
                            </div>
                        ))}
                        <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                        <div className="flex justify-between text-sm">
                            <span style={{ color: '#9aaa90' }}>Subtotal</span>
                            <span style={{ color: '#f5f0e8' }}>₱{Number(order.subtotal).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span style={{ color: '#9aaa90' }}>Shipping Fee</span>
                            <span style={{ color: '#f5f0e8' }}>₱{Number(order.shipping_fee).toLocaleString()}</span>
                        </div>
                        <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                        <div className="flex justify-between font-bold">
                            <span style={{ color: '#f5f0e8' }}>Total Paid</span>
                            <span style={{ color: '#8fbc8f' }}>₱{Number(order.total).toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Review Prompt Section */}
                <div className="p-6 rounded-2xl mb-6" style={{ background: 'rgba(74,124,74,0.08)', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                    <h2 className="text-lg font-semibold mb-4" style={{ color: '#f5f0e8' }}>Rate Your Purchase</h2>
                    <p className="text-sm mb-6" style={{ color: '#9aaa90' }}>
                        How was your experience with the products you ordered? Your feedback helps us improve!
                    </p>
                    
                    <div className="space-y-4">
                        {order.items.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                <div className="flex-1">
                                    <p className="font-medium text-sm" style={{ color: '#f5f0e8' }}>{item.name}</p>
                                    <p className="text-xs" style={{ color: '#9aaa90' }}>Quantity: {item.quantity}</p>
                                </div>
                                
                                {reviewMode === item.product_id ? (
                                    <div className="w-full p-4 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                        <div className="mb-4">
                                            <label className="block text-sm font-medium mb-2" style={{ color: '#9aaa90' }}>Rating</label>
                                            <div className="flex gap-2 mb-3">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <button
                                                        key={star}
                                                        onClick={() => {
                                                            setReviews(prev => ({
                                                                ...prev,
                                                                [item.product_id]: { ...prev[item.product_id], rating: star }
                                                            }));
                                                        }}
                                                        className="text-2xl transition-all transform hover:scale-110"
                                                        style={{ 
                                                            color: (reviews[item.product_id]?.rating || 0) >= star ? '#fbbf24' : '#374151',
                                                            background: 'none', 
                                                            border: 'none', 
                                                            cursor: 'pointer' 
                                                        }}
                                                    >
                                                        {(reviews[item.product_id]?.rating || 0) >= star ? '★' : '☆'}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <div className="mb-4">
                                            <label className="block text-sm font-medium mb-2" style={{ color: '#9aaa90' }}>Your Review (Optional)</label>
                                            <textarea
                                                value={reviews[item.product_id]?.comment || ''}
                                                onChange={(e) => setReviews(prev => ({
                                                    ...prev,
                                                    [item.product_id]: { ...prev[item.product_id], comment: e.target.value }
                                                }))}
                                                className="w-full p-3 rounded-lg text-sm"
                                                style={{ 
                                                    background: 'rgba(255,255,255,0.05)', 
                                                    border: '0.5px solid rgba(255,255,255,0.15)', 
                                                    color: '#f5f0e8' 
                                                }}
                                                rows="3"
                                                placeholder="Share your experience with this product..."
                                            />
                                        </div>
                                        
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => {
                                                    if (reviews[item.product_id]?.rating) {
                                                        setSubmittingReview(true);
                                                        router.post(`/products/${item.product_id}/reviews`, {
                                                            rating: reviews[item.product_id].rating,
                                                            comment: reviews[item.product_id]?.comment || 'Quick review from order confirmation'
                                                        }, {
                                                            onSuccess: () => {
                                                                setReviewMode(null);
                                                                setSubmittingReview(false);
                                                            },
                                                            onFinish: () => setSubmittingReview(false)
                                                        });
                                                    }
                                                }}
                                                disabled={!reviews[item.product_id]?.rating || submittingReview}
                                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                                style={{ 
                                                    background: reviews[item.product_id]?.rating ? '#4a7c4a' : 'rgba(255,255,255,0.1)',
                                                    color: '#f5f0e8',
                                                    border: 'none',
                                                    cursor: reviews[item.product_id]?.rating ? 'pointer' : 'not-allowed',
                                                    opacity: reviews[item.product_id]?.rating ? 1 : 0.5
                                                }}
                                            >
                                                {submittingReview ? 'Submitting...' : 'Submit Review'}
                                            </button>
                                            <button
                                                onClick={() => setReviewMode(null)}
                                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                                style={{ background: 'rgba(255,255,255,0.1)', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => {
                                                setReviewMode(item.product_id);
                                                setReviews(prev => ({
                                                    ...prev,
                                                    [item.product_id]: { rating: 5, comment: '' }
                                                }));
                                            }}
                                            className="px-4 py-2 rounded-lg text-xs font-medium transition-all"
                                            style={{ background: '#4a7c4a', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}
                                        >
                                            Rate Now
                                        </button>
                                        <button
                                            onClick={() => setReviewMode('skip')}
                                            className="text-xs"
                                            style={{ color: '#9aaa90', background: 'none', border: 'none', cursor: 'pointer' }}
                                        >
                                            Skip
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    {reviewMode === 'skip' && (
                        <div className="mt-4 p-4 rounded-lg text-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
                            <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>
                                You can always leave reviews later from the product pages!
                            </p>
                            <button
                                onClick={() => setReviewMode(null)}
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                style={{ background: 'rgba(255,255,255,0.1)', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}
                            >
                                Got it!
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap gap-3">
                    <Link href="/shop" className="flex-1 text-center py-3.5 rounded-xl text-sm font-medium bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all">Continue Shopping</Link>
                    <Link href="/orders" className="flex-1 text-center py-3.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all">View My Orders</Link>
                </div>
            </div>
        </MainLayout>
    );
}