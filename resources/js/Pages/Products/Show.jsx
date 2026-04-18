import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import ButtonLink from '../../Components/ButtonLink';

export default function ProductShow({ product, related, reviews }) {
    const [qty, setQty]   = useState(1);
    const [added, setAdded] = useState(false);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [showReviewForm, setShowReviewForm] = useState(false);
    const { auth } = usePage().props;

    const handleAdd = () => {
        if (!auth.user) { router.visit('/login'); return; }
        router.post('/cart/add', { product_id: product.id, quantity: qty }, {
            onSuccess: () => { setAdded(true); setTimeout(() => setAdded(false), 2000); },
        });
    };

    const stockLabel = () => {
        if (product.stock === 0) return { text: 'Out of Stock', color: '#e07070' };
        if (product.stock <= 5)  return { text: `Low Stock — only ${product.stock} left`, color: '#c8a96e' };
        return { text: `In Stock (${product.stock} available)`, color: '#8fbc8f' };
    };

    const sl = stockLabel();

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto px-6 py-12">
                <ButtonLink href="/shop" variant="ghost" className="mb-8 inline-block">
                    ← Back to Shop
                </ButtonLink>

                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    {/* Image */}
                    <div className="rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)', minHeight: 400 }}>
                        {product.image_url
                            ? <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                            : <div className="h-full flex items-center justify-center text-8xl">🍵</div>
                        }
                    </div>

                    {/* Info */}
                    <div className="py-4">
                        <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9aaa90' }}>{product.category}</p>
                        <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>{product.name}</h1>
                        <p className="text-3xl font-bold mb-4" style={{ color: '#8fbc8f' }}>₱{Number(product.price).toLocaleString()}</p>
                        <p className="text-sm mb-6" style={{ color: sl.color }}>● {sl.text}</p>
                        <p className="text-sm leading-relaxed mb-8" style={{ color: '#9aaa90' }}>{product.description}</p>

                        {product.stock > 0 ? (
                            <>
                                <div className="flex items-center gap-4 mb-5">
                                    <label className="text-sm" style={{ color: '#9aaa90' }}>Quantity</label>
                                    <div className="flex items-center rounded-lg overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.15)' }}>
                                        <button onClick={() => setQty(q => Math.max(1, q - 1))}
                                            className="w-10 h-10 flex items-center justify-center text-lg"
                                            style={{ background: 'rgba(255,255,255,0.05)', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}>-</button>
                                        <span className="w-12 text-center text-sm font-medium" style={{ color: '#f5f0e8' }}>{qty}</span>
                                        <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                                            className="w-10 h-10 flex items-center justify-center text-lg"
                                            style={{ background: 'rgba(255,255,255,0.05)', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}>+</button>
                                    </div>
                                </div>
                                <button onClick={handleAdd}
                                    className="w-full py-4 rounded-xl font-semibold text-base transition-all"
                                    style={{ background: added ? 'rgba(74,124,74,0.5)' : '#4a7c4a', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}>
                                    {added ? 'Added to Cart!' : 'Add to Cart'}
                                </button>
                            </>
                        ) : (
                            <div className="w-full py-4 rounded-xl font-semibold text-base text-center"
                                style={{ background: 'rgba(224,112,112,0.2)', color: '#e07070', border: '1px solid rgba(224,112,112,0.3)' }}>
                                Out of Stock
                            </div>
                        )}
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-16">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold" style={{ color: '#f5f0e8', fontFamily: 'Playfair Display, serif' }}>
                            Customer Reviews
                        </h2>
                        {auth.user && (
                            <button 
                                onClick={() => setShowReviewForm(!showReviewForm)}
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                style={{ background: '#4a7c4a', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}
                            >
                                {showReviewForm ? 'Cancel' : 'Write a Review'}
                            </button>
                        )}
                    </div>

                    {/* Review Form */}
                    {showReviewForm && auth.user && (
                        <div className="mb-8 p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <h3 className="text-lg font-semibold mb-4" style={{ color: '#f5f0e8' }}>Write Your Review</h3>
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                router.post(`/products/${product.id}/reviews`, reviewForm, {
                                    onSuccess: () => {
                                        setReviewForm({ rating: 5, comment: '' });
                                        setShowReviewForm(false);
                                    },
                                });
                            }}>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#9aaa90' }}>Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                                                className="text-2xl transition-colors"
                                                style={{ color: star <= reviewForm.rating ? '#fbbf24' : '#374151', background: 'none', border: 'none', cursor: 'pointer' }}
                                            >
                                                {star <= reviewForm.rating ? '★' : '☆'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#9aaa90' }}>Your Review</label>
                                    <textarea
                                        value={reviewForm.comment}
                                        onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                                        className="w-full p-3 rounded-lg text-sm"
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.15)', color: '#f5f0e8' }}
                                        rows="4"
                                        placeholder="Share your experience with this product..."
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="px-6 py-2 rounded-lg font-medium transition-all"
                                    style={{ background: '#4a7c4a', color: '#f5f0e8', border: 'none', cursor: 'pointer' }}
                                >
                                    Submit Review
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Reviews List */}
                    {reviews && reviews.length > 0 ? (
                        <div className="space-y-4">
                            {reviews.map(review => (
                                <div key={review.id} className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: 'rgba(74,124,74,0.3)', color: '#8fbc8f' }}>
                                            {review.user?.name?.charAt(0) || 'A'}
                                        </div>
                                        <div>
                                            <p className="font-medium" style={{ color: '#f5f0e8' }}>{review.user?.name || 'Anonymous'}</p>
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <span key={star} style={{ color: star <= review.rating ? '#fbbf24' : '#374151' }}>
                                                        {star <= review.rating ? '★' : '☆'}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12" style={{ color: '#9aaa90' }}>
                            <p>No reviews yet. Be the first to review this product!</p>
                        </div>
                    )}
                </div>

                {/* Related */}
                {related.length > 0 && (
                    <div>
                        <h2 className="text-xl font-bold mb-6" style={{ color: '#f5f0e8', fontFamily: 'Playfair Display, serif' }}>You may also like</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {related.map(p => (
                                <Link key={p.id} href={`/shop/${p.slug}`} className="rounded-xl overflow-hidden transition-transform hover:-translate-y-1"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                                    <div className="h-36 flex items-center justify-center text-4xl"
                                        style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)' }}>
                                        {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" /> : '🍵'}
                                    </div>
                                    <div className="p-3">
                                        <p className="text-xs font-medium mb-1 leading-tight" style={{ color: '#f5f0e8' }}>{p.name}</p>
                                        <p className="text-xs" style={{ color: '#8fbc8f' }}>₱{Number(p.price).toLocaleString()}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}