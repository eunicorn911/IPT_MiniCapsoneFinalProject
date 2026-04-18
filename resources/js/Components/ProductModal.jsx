import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductModal({ product, isOpen, onClose }) {
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const { auth } = usePage().props;

    if (!isOpen || !product) return null;

    const handleAdd = () => {
        if (!auth.user) { 
            router.visit('/login'); 
            return; 
        }
        
        router.post('/cart/add', { product_id: product.id, quantity: qty }, {
            onSuccess: () => { 
                setAdded(true); 
                setTimeout(() => setAdded(false), 2000); 
            },
        });
    };

    const stockLabel = () => {
        if (product.stock === 0) return { text: 'Out of Stock', color: '#e07070' };
        if (product.stock <= 5)  return { text: `Low Stock ${product.stock} left`, color: '#c8a96e' };
        return { text: `In Stock (${product.stock} available)`, color: '#8fbc8f' };
    };

    const sl = stockLabel();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                    >
                        ×
                    </button>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-8 p-6">
                    {/* Image */}
                    <div className="rounded-xl overflow-hidden bg-gray-100" style={{ minHeight: 400 }}>
                        {product.image_url
                            ? <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                            : <div className="h-full flex items-center justify-center text-8xl"> Matcha </div>
                        }
                    </div>

                    {/* Product Info */}
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">{product.category}</p>
                            <p className="text-3xl font-bold text-green-600">P{Number(product.price).toLocaleString()}</p>
                            <p className="text-sm mt-2" style={{ color: sl.color }}>Status: {sl.text}</p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed">{product.description}</p>
                            {product.short_description && (
                                <p className="text-gray-500 text-sm mt-2">{product.short_description}</p>
                            )}
                        </div>

                        {product.stock > 0 ? (
                            <div className="space-y-4">
                                {/* Quantity Selector */}
                                <div className="flex items-center gap-4">
                                    <label className="text-sm font-medium text-gray-700">Quantity:</label>
                                    <div className="flex items-center rounded-lg border border-gray-300 overflow-hidden">
                                        <button 
                                            onClick={() => setQty(q => Math.max(1, q - 1))}
                                            className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700"
                                        >
                                            -
                                        </button>
                                        <span className="w-12 text-center font-medium text-gray-900">{qty}</span>
                                        <button 
                                            onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                                            className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        Max: {product.stock} available
                                    </span>
                                </div>

                                {/* Add to Cart Button */}
                                <button 
                                    onClick={handleAdd}
                                    disabled={added}
                                    className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
                                        added 
                                            ? 'bg-green-100 text-green-700 cursor-not-allowed' 
                                            : 'bg-green-600 hover:bg-green-700 text-white'
                                    }`}
                                >
                                    {added ? 'Added to Cart!' : 'Add to Cart'}
                                </button>
                            </div>
                        ) : (
                            <div className="w-full py-3 px-6 rounded-xl font-semibold text-center bg-red-100 text-red-700 border border-red-200">
                                Out of Stock
                            </div>
                        )}

                        {/* Product Details */}
                        <div className="border-t pt-4">
                            <h3 className="font-semibold text-gray-900 mb-2">Product Details</h3>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p>Category: {product.category}</p>
                                <p>Stock: {product.stock} units</p>
                                <p>Product ID: #{product.id}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t p-4 bg-gray-50 rounded-b-2xl">
                    <div className="flex justify-between items-center">
                        <button 
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        >
                            Continue Shopping
                        </button>
                        {product.stock > 0 && (
                            <button 
                                onClick={handleAdd}
                                disabled={added}
                                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                                    added 
                                        ? 'bg-green-100 text-green-700' 
                                        : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                            >
                                {added ? 'Added!' : 'Add to Cart'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
