import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function MainLayout({ children }) {
    const { auth, cartCount, flash } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collectionsOpen, setCollectionsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [showFlash, setShowFlash] = useState(true);

    // Auto-hide flash messages after 3 seconds
    useEffect(() => {
        if (flash?.success || flash?.error) {
            setShowFlash(true);
            const timer = setTimeout(() => {
                setShowFlash(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    return (
        <div className="min-h-screen flex flex-col" style={{ background: '#0f1f0f', fontFamily: "'DM Sans', sans-serif" }}>
            {/* Flash messages */}
            {flash?.success && showFlash && (
                <div className="fixed top-4 right-4 z-50 bg-green-800 border border-green-600 text-green-100 px-5 py-3 rounded-lg shadow-lg text-sm">
                    {flash.success}
                </div>
            )}
            {flash?.error && showFlash && (
                <div className="fixed top-4 right-4 z-50 bg-red-900 border border-red-700 text-red-100 px-5 py-3 rounded-lg shadow-lg text-sm">
                    {flash.error}
                </div>
            )}

            {/* Navbar */}
            <nav className="sticky top-0 z-40 border-b" style={{ background: 'rgba(15,31,15,0.92)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
                    <Link href="/" className="text-xl font-bold" style={{ color: '#f5f0e8', fontFamily: 'Playfair Display, serif' }}>
                        Just Matcha
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/shop" className="text-sm transition-colors" style={{ color: '#9aaa90' }}
                            onMouseEnter={e => e.target.style.color='#f5f0e8'}
                            onMouseLeave={e => e.target.style.color='#9aaa90'}>Shop</Link>

                        <div className="relative">
                            <button 
                                onClick={() => setCollectionsOpen(!collectionsOpen)}
                                className="text-sm transition-colors flex items-center gap-1" 
                                style={{ color: '#9aaa90', background: 'none', border: 'none', cursor: 'pointer' }}
                                onMouseEnter={e => !collectionsOpen && (e.target.style.color='#f5f0e8')}
                                onMouseLeave={e => !collectionsOpen && (e.target.style.color='#9aaa90')}>
                                Collections <span style={{ fontSize: 10 }}>▾</span>
                            </button>
                            {collectionsOpen && (
                                <div className="absolute top-full left-0 mt-3 rounded-lg overflow-hidden py-2 min-w-[180px] z-50"
                                    style={{ background: 'rgba(20,38,20,0.97)', border: '0.5px solid rgba(255,255,255,0.12)' }}>
                                    <Link href="/shop" onClick={() => setCollectionsOpen(false)} className="block px-5 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90' }}>All Products</Link>
                                    <Link href="/shop?category=Matcha+Powder" onClick={() => setCollectionsOpen(false)} className="block px-5 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90' }}>Matcha Powder</Link>
                                    <Link href="/shop?category=Tools+%26+Accessories" onClick={() => setCollectionsOpen(false)} className="block px-5 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90' }}>Tools & Accessories</Link>
                                    <Link href="/shop?category=Gift+Sets" onClick={() => setCollectionsOpen(false)} className="block px-5 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90' }}>Gift Sets</Link>
                                </div>
                            )}
                        </div>

                        <button 
                            onClick={() => {
                                const reviewsSection = document.getElementById('reviews');
                                if (reviewsSection) {
                                    reviewsSection.scrollIntoView({ behavior: 'smooth' });
                                } else {
                                    // If not on landing page, navigate to landing page then scroll
                                    window.location.href = '/#reviews';
                                }
                            }}
                            className="text-sm hover:text-white transition-colors"
                            style={{ color: '#9aaa90', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            Reviews
                        </button>
                        <Link href="/about" className="text-sm" style={{ color: '#9aaa90' }}>About</Link>
                    </div>

                    <div className="flex items-center gap-3">
                        {auth.user && (
                            <Link href="/orders" className="flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all"
                            >
                                My Orders
                            </Link>
                        )}
                        <Link href={auth.user ? '/cart' : '/login'} className="flex items-center gap-2 text-sm px-4 py-2 rounded-full relative bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all"
                        >
                            Cart
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs flex items-center justify-center font-semibold bg-green-800 text-white"
                                >{cartCount}</span>
                            )}
                        </Link>

                        {auth.user ? (
                            <div className="relative">
                                <button 
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-colors"
                                    style={{ background: 'rgba(255,255,255,0.08)', border: '0.5px solid rgba(255,255,255,0.15)', color: '#f5f0e8', cursor: 'pointer' }}>
                                    {auth.user?.name ? auth.user.name.charAt(0).toUpperCase() : 'U'}
                                </button>
                                {profileOpen && (
                                    <div className="absolute right-0 top-full mt-2 rounded-lg py-1 min-w-[160px] z-50"
                                        style={{ background: 'rgba(20,38,20,0.97)', border: '0.5px solid rgba(255,255,255,0.12)' }}>
                                        <div className="px-4 py-2 text-xs font-medium" style={{ color: '#9aaa90' }}>
                                            {auth.user?.name || 'User'}
                                        </div>
                                        <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                                        {!!auth.isAdmin && (
                                            <Link href="/admin/dashboard" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-white/5" style={{ color: '#8fbc8f' }}>
                                                Admin Panel
                                            </Link>
                                        )}
                                        <Link href="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90' }}>
                                            My Orders
                                        </Link>
                                        <Link href="/logout" method="post" as="button" onClick={() => setProfileOpen(false)} className="block w-full text-left px-4 py-2 text-sm hover:bg-white/5" style={{ color: '#9aaa90', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            Logout
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link href="/login" className="text-sm px-4 py-2 rounded-lg bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            <footer className="border-t mt-auto" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(10,20,10,0.6)' }}>
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-lg font-bold" style={{ color: '#f5f0e8', fontFamily: 'Playfair Display, serif' }}>Just Matcha</span>
                    <div className="flex gap-6">
                        <Link href="/" className="text-sm" style={{ color: '#9aaa90' }}>Home</Link>
                        <Link href="/shop" className="text-sm" style={{ color: '#9aaa90' }}>Shop</Link>
                    </div>
                    <p className="text-xs" style={{ color: 'rgba(154,170,144,0.5)' }}> 2026 Just Matcha & Co. All rights reserved. Made with in the Philippines</p>
                </div>
            </footer>
        </div>
    );
}