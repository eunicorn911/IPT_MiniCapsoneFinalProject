import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function ShopSimple({ products = { data: [] }, categories = [] }) {
    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-8" style={{ color: '#f5f0e8', fontFamily: 'Playfair Display, serif' }}>
                    Our Shop
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products && products.data && products.data.length > 0 ? (
                        products.data.map(product => (
                            <div key={product.id} className="rounded-2xl overflow-hidden p-4" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                                <div className="h-40 bg-gradient-to-br from-green-800 to-green-900 rounded-lg mb-4 flex items-center justify-center text-4xl">
                                    {product.image_url ? (
                                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                    ) : (
                                        '🍵'
                                    )}
                                </div>
                                <h3 className="font-bold text-lg mb-2" style={{ color: '#f5f0e8' }}>{product.name}</h3>
                                <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>{product.short_description}</p>
                                <p className="text-lg font-bold mb-4" style={{ color: '#8fbc8f' }}>₱{Number(product.price).toLocaleString()}</p>
                                <Link 
                                    href={`/shop/${product.slug}`}
                                    className="block text-center py-2 rounded-lg font-medium text-sm bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all"
                                >
                                    View Details
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-20" style={{ color: '#9aaa90' }}>
                            <p className="text-lg">No products found</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
