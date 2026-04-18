import { Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import ProductModal from '../../Components/ProductModal';

export default function ProductIndex(props) {
    // Safely extract props
    const products = props.products && typeof props.products === 'object' ? props.products : { data: [] };
    const categories = Array.isArray(props.categories) ? props.categories : [];
    const sectionImages = props.sectionImages || {};
    
    // Modal state
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Auto-refresh mechanism to check for new products
    useEffect(() => {
        // Set up periodic refresh to check for new products (every 30 seconds)
        const refreshInterval = setInterval(() => {
            // Only refresh if user is not actively interacting with the page
            if (!isModalOpen) {
                router.reload({ only: ['products'], preserveScroll: true });
            }
        }, 30000); // 30 seconds
        
        // Clean up interval on component unmount
        return () => clearInterval(refreshInterval);
    }, [isModalOpen]);
    
    const openModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };
    
    const closeModal = () => {
        setSelectedProduct(null);
        setIsModalOpen(false);
    };
    
    const manualRefresh = () => {
        router.reload({ only: ['products'], preserveScroll: true });
    };
    
    const statusBadge = (p) => {
        if (!p || typeof p !== 'object') return null;
        if (p.stock === 0)  return <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(224,112,112,0.15)', color: '#e07070' }}>Out of Stock</span>;
        if (p.stock <= 5)   return <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(200,169,110,0.15)', color: '#c8a96e' }}>Low Stock</span>;
        return <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(74,124,74,0.15)', color: '#8fbc8f' }}>In Stock</span>;
    };

    const productList = products && Array.isArray(products.data) ? products.data : [];

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="mb-8 flex justify-between items-start">
                    <div>
                        <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9aaa90' }}>The Catalog</p>
                        <h1 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                            Curated for <em className="italic" style={{ color: '#8fbc8f' }}>matcha lovers</em>
                        </h1>
                    </div>
                    <button 
                        onClick={manualRefresh}
                        className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium transition-all flex items-center gap-2"
                        title="Refresh products"
                    >
                        <span style={{ display: 'inline-block', animation: 'none' }}>Refresh</span>
                    </button>
                </div>

                {/* Grid */}
                {productList.length === 0 ? (
                    <div className="text-center py-20" style={{ color: '#9aaa90' }}>No products found.</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {productList.map(product => (
                            <div key={product.id} className="rounded-2xl overflow-hidden transition-transform hover:-translate-y-1"
                                style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                                <div 
                                    className="h-52 flex items-center justify-center relative overflow-hidden cursor-pointer"
                                    style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)' }}
                                    onClick={() => openModal(product)}
                                >
                                    {product.image_url
                                        ? <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                        : <span className="text-5xl"> Matcha </span>
                                    }
                                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                                        <span className="text-white text-sm font-medium opacity-0 hover:opacity-100 transition-all duration-200 bg-black bg-opacity-50 px-3 py-1 rounded">
                                            Quick View
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <p className="text-xs mb-1" style={{ color: '#9aaa90' }}>{product.category}</p>
                                    <h3 className="font-semibold text-base mb-1 leading-tight" style={{ color: '#f5f0e8' }}>{product.name}</h3>
                                    <p className="text-xs mb-3 line-clamp-2" style={{ color: '#9aaa90' }}>{product.short_description}</p>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-bold text-base" style={{ color: '#f5f0e8' }}>₱{Number(product.price).toLocaleString()}</span>
                                        {statusBadge(product)}
                                    </div>
                                    <Link href={`/shop/${product.slug}`}
                                        classNames="block text-center py-2 rounded-lg text-sm font-medium w-full transition-all text-green-600 border border-green-600 hover:bg-green-600 hover:text-white active:bg-green-700">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {products && products.last_page > 1 && Array.isArray(products.links) && (
                    <div className="flex justify-center gap-2 mt-10">
                        {products.links.map((link, i) => (
                            <a 
                                key={i}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                style={{
                                    display: 'inline-block',
                                    padding: '6px 14px',
                                    borderRadius: 6,
                                    fontSize: 13,
                                    background: link.active ? '#4a7c4a' : 'rgba(255,255,255,0.05)',
                                    border: '0.5px solid rgba(255,255,255,0.1)',
                                    color: link.active ? '#f5f0e8' : '#9aaa90',
                                    textDecoration: 'none',
                                    opacity: link.url ? 1 : 0.4,
                                    pointerEvents: link.url ? 'auto' : 'none'
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
            
            {/* Product Modal */}
            <ProductModal 
                product={selectedProduct} 
                isOpen={isModalOpen} 
                onClose={closeModal} 
            />
        </MainLayout>
    );
}
