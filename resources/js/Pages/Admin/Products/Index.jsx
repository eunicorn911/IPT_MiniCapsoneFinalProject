import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function AdminProductsIndex({ products, categories, filters }) {
    const [showModal, setShowModal] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [form, setForm] = useState({ name: '', description: '', short_description: '', price: '', stock: '', category: 'Matcha Powder', is_available: true, image: null });
    const [search, setSearch] = useState(filters.search || '');

    const resetForm = () => setForm({ name: '', description: '', short_description: '', price: '', stock: '', category: 'Matcha Powder', is_available: true, image: null });

    const openCreate = () => { resetForm(); setEditProduct(null); setShowModal(true); };
    const openEdit   = (p) => {
        setForm({ name: p.name, description: p.description, short_description: p.short_description || '', price: p.price, stock: p.stock, category: p.category, is_available: p.is_available, image: null });
        setEditProduct(p);
        setShowModal(true);
    };

    const submit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', form);
        
        // Validate required fields
        if (!form.name || !form.price || !form.stock || !form.category || !form.description) {
            console.error('Missing required fields:', { name: !!form.name, price: !!form.price, stock: !!form.stock, category: !!form.category, description: !!form.description });
            alert('Please fill in all required fields');
            return;
        }
        
        const data = new FormData();
        Object.entries(form).forEach(([k, v]) => { 
            if (v !== null) {
                // Convert boolean to string for FormData
                const value = typeof v === 'boolean' ? (v ? '1' : '0') : v;
                console.log(`Appending ${k}:`, value);
                data.append(k, value); 
            }
        });
        
        if (editProduct) {
            data.append('_method', 'PUT');
            console.log('Updating product:', editProduct.id);
            router.post(`/admin/products/${editProduct.id}`, data, { 
                onSuccess: () => {
                    console.log('Product updated successfully');
                    setShowModal(false);
                },
                onError: (errors) => {
                    console.error('Update errors:', errors);
                    alert('Error updating product: ' + JSON.stringify(errors));
                }
            });
        } else {
            console.log('Creating new product');
            router.post('/admin/products', data, { 
                onSuccess: (page) => {
                    console.log('Product created successfully');
                    setShowModal(false);
                    // Show success message and optionally redirect to view the product
                    if (page.props.flash?.success) {
                        // You could add a confirmation dialog here to view the product
                        setTimeout(() => {
                            const shouldView = confirm('Product created successfully! Would you like to view it on the store?');
                            if (shouldView) {
                                // Navigate to the shop page to see the new product
                                window.open('/shop', '_blank');
                            }
                        }, 500);
                    }
                },
                onError: (errors) => {
                    console.error('Creation errors:', errors);
                    alert('Error creating product: ' + JSON.stringify(errors));
                }
            });
        }
    };

    const del = (id) => { if (confirm('Delete this product?')) router.delete(`/admin/products/${id}`); };
    const toggle = (id) => router.patch(`/admin/products/${id}/toggle`);
    const applySearch = () => router.get('/admin/products', { search }, { preserveState: true });
    
    const generateProductQR = (product) => {
        router.post('/admin/products/generate-qr', { product_id: product.id }, {
            onSuccess: () => {
                console.log('QR code generated for product:', product.name);
                alert('QR code generated successfully! Check your downloads folder.');
            },
            onError: (errors) => {
                console.error('QR code generation failed:', errors);
                alert('Failed to generate QR code: ' + JSON.stringify(errors));
            }
        });
    };

    const inputSt = { width: '100%', padding: '9px 12px', borderRadius: 8, fontSize: 13, background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f0e8', outline: 'none', fontFamily: 'DM Sans, sans-serif' };
    const labelSt = { display: 'block', fontSize: 11, color: '#9aaa90', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.6px' };

    return (
        <AdminLayout title="Product Management">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-3 mb-6">
                <input type="text" placeholder="Search products…" value={search}
                    onChange={e => setSearch(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && applySearch()}
                    style={{ ...inputSt, flex: '1 1 200px' }} />
                <button onClick={applySearch} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium transition-all">Search</button>
                <button onClick={openCreate} className="px-4 py-2 rounded-lg bg-green-700 hover:bg-green-600 text-white border border-transparent text-sm font-medium transition-all">+ Add Product</button>
            </div>

            {/* Table */}
            <div className="rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(0,0,0,0.2)' }}>
                            {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, letterSpacing: '0.6px', textTransform: 'uppercase', color: '#9aaa90' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {products.data.map(p => (
                            <tr key={p.id} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '12px 16px' }}>
                                    <div className="flex items-center gap-3">
                                        <div style={{ width: 40, height: 40, borderRadius: 8, background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, overflow: 'hidden' }}>
                                            {p.image_url ? <img src={p.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🍵'}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: 13, color: '#f5f0e8', fontWeight: 500 }}>{p.name}</p>
                                            <p style={{ fontSize: 11, color: '#9aaa90' }}>{p.short_description?.slice(0, 40)}…</p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '12px 16px', fontSize: 12, color: '#9aaa90' }}>{p.category}</td>
                                <td style={{ padding: '12px 16px', fontSize: 13, color: '#f5f0e8' }}>₱{Number(p.price).toLocaleString()}</td>
                                <td style={{ padding: '12px 16px' }}>
                                    <span style={{ fontSize: 13, color: p.stock <= 5 ? '#e07070' : '#f5f0e8' }}>{p.stock}</span>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <button onClick={() => toggle(p.id)} className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${p.is_available ? 'bg-green-700/30 text-green-400 border border-green-600/50' : 'bg-white/10 text-gray-400 border border-white/20'}`}>
                                        {p.is_available ? 'Available' : 'Hidden'}
                                    </button>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <div className="flex gap-2 flex-wrap">
                                        <button onClick={() => openEdit(p)} className="px-3 py-1 rounded-md text-xs font-medium bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/50 transition-all">Edit</button>
                                        <button onClick={() => window.open(`/shop/${p.slug}`, '_blank')} className="px-3 py-1 rounded-md text-xs font-medium bg-green-600/20 hover:bg-green-600/30 text-green-400 border border-green-600/50 transition-all">View</button>
                                        <button onClick={() => generateProductQR(p)} className="px-3 py-1 rounded-md text-xs font-medium bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 border border-purple-600/50 transition-all">QR Code</button>
                                        <button onClick={() => del(p.id)} className="px-3 py-1 rounded-md text-xs font-medium bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50 transition-all">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {products.last_page > 1 && (
                <div className="flex gap-2 mt-5">
                    {products.links.map((l, i) => (
                        <button key={i} onClick={() => l.url && router.visit(l.url)}
                            dangerouslySetInnerHTML={{ __html: l.label }}
                            style={{ padding: '6px 14px', borderRadius: 6, fontSize: 13, cursor: l.url ? 'pointer' : 'default', background: l.active ? '#4a7c4a' : 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.08)', color: l.active ? '#f5f0e8' : '#9aaa90', opacity: l.url ? 1 : 0.4 }} />
                    ))}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                    <div style={{ background: '#1a2e1a', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: 16, padding: 28, width: '100%', maxWidth: 560, maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f5f0e8', marginBottom: 20 }}>{editProduct ? 'Edit Product' : 'Add Product'}</h3>
                        <form onSubmit={submit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label htmlFor="product-name" style={labelSt}>Product Name</label>
                                    <input id="product-name" name="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inputSt} required />
                                </div>
                                <div>
                                    <label htmlFor="price" style={labelSt}>Price (₱)</label>
                                    <input id="price" name="price" type="number" step="0.01" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} style={inputSt} required />
                                </div>
                                <div>
                                    <label htmlFor="stock" style={labelSt}>Stock</label>
                                    <input id="stock" name="stock" type="number" min="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} style={inputSt} required />
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label htmlFor="category" style={labelSt}>Category</label>
                                    <select id="category" name="category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={inputSt}>
                                        <option>Matcha Powder</option>
                                        <option>Tools & Accessories</option>
                                        <option>Gift Sets</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label htmlFor="short-description" style={labelSt}>Short Description</label>
                                    <input id="short-description" name="short_description" value={form.short_description} onChange={e => setForm(f => ({ ...f, short_description: e.target.value }))} style={inputSt} />
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label htmlFor="description" style={labelSt}>Full Description</label>
                                    <textarea id="description" name="description" rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} style={{ ...inputSt, resize: 'vertical' }} required />
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label htmlFor="image" style={labelSt}>Product Image</label>
                                    <input id="image" name="image" type="file" accept="image/*" onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))} style={{ ...inputSt, padding: '7px 12px' }} />
                                </div>
                                <div style={{ gridColumn: '1/-1', display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <input type="checkbox" id="is-available" name="is_available" checked={form.is_available} onChange={e => setForm(f => ({ ...f, is_available: e.target.checked }))} />
                                    <label htmlFor="is-available" style={{ fontSize: 13, color: '#9aaa90', cursor: 'pointer' }}>Available for purchase</label>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                                <button type="submit" style={{ flex: 1, padding: '12px', background: '#4a7c4a', border: 'none', borderRadius: 8, color: '#f5f0e8', fontWeight: 500, cursor: 'pointer', fontSize: 14 }}>
                                    {editProduct ? 'Save Changes' : 'Create Product'}
                                </button>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#9aaa90', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}