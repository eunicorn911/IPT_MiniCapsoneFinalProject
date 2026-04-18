import { Link, usePage } from '@inertiajs/react';

const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard',   icon: 'D' },
    { href: '/admin/orders',    label: 'Orders',      icon: 'O' },
    { href: '/admin/products',  label: 'Products',    icon: 'P' },
    { href: '/admin/reports',   label: 'Reports',     icon: 'R' },
];

export default function AdminLayout({ children, title = 'Admin Panel' }) {
    const pageProps = usePage().props || {};
    const auth = pageProps.auth || {};
    const flash = pageProps.flash || {};
    const path = window.location.pathname;

    return (
        <div className="min-h-screen flex flex-col" style={{ background: '#0f1f0f', color: '#f5f0e8', fontFamily: "'DM Sans', sans-serif" }}>
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-3 border-b" style={{ background: 'rgba(15,31,15,0.95)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <Link href="/" className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>Just Matcha</Link>
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(74,124,74,0.2)', color: '#8fbc8f', border: '0.5px solid rgba(74,124,74,0.3)' }}>Admin Panel</span>
                <div className="flex items-center gap-3">
                    <span className="text-sm" style={{ color: '#9aaa90' }}>{auth.user?.name}</span>
                    <Link href="/logout" method="post" as="button" className="text-xs px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.1)', color: '#9aaa90', cursor: 'pointer' }}>
                        Logout
                    </Link>
                </div>
            </div>

            {flash?.success && (
                <div className="mx-6 mt-4 px-4 py-3 rounded-lg text-sm" style={{ background: 'rgba(74,124,74,0.2)', border: '0.5px solid rgba(74,124,74,0.4)', color: '#8fbc8f' }}>
                    {flash.success}
                </div>
            )}

            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-52 border-r flex-shrink-0" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(10,20,10,0.5)' }}>
                    <nav className="py-6">
                        {navItems.map(item => (
                            <Link key={item.href} href={item.href}
                                className="flex items-center gap-3 px-6 py-3 text-sm transition-colors"
                                style={{
                                    color: path.startsWith(item.href) ? '#f5f0e8' : '#9aaa90',
                                    background: path.startsWith(item.href) ? 'rgba(255,255,255,0.05)' : 'transparent',
                                    borderLeft: path.startsWith(item.href) ? '2px solid #8fbc8f' : '2px solid transparent',
                                }}>
                                <span>{item.icon}</span> {item.label}
                            </Link>
                        ))}
                    </nav>
                </aside>

                {/* Content */}
                <main className="flex-1 p-8">
                    {title && <h1 className="text-xl font-semibold mb-6" style={{ color: '#f5f0e8' }}>{title}</h1>}
                    {children}
                </main>
            </div>
        </div>
    );
}