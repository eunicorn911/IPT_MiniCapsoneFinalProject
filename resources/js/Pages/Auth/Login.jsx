import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Login() {
    const { errors, flash } = usePage().props;
    const [form, setForm]   = useState({ email: '', password: '', remember: false });
    const [loading, setLoading] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        setLoading(true);
        router.post('/login', form, { onFinish: () => setLoading(false) });
    };

    const inputStyle = { width: '100%', padding: '12px 14px', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', background: 'white', border: '1px solid rgba(74,124,74,0.2)', color: '#1a2e1a' };
    const labelStyle = { display: 'block', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#4a7c4a', marginBottom: 6 };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', fontFamily: 'DM Sans, sans-serif' }}>
            {/* Left panel */}
            <div style={{ background: 'linear-gradient(160deg,#1a3a1a,#0f2a0f)', display: 'flex', alignItems: 'flex-end', padding: '48px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: 160, opacity: 0.15, pointerEvents: 'none' }}>🍵</div>
                <div style={{ position: 'relative' }}>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: '#f5f0e8', marginBottom: 8 }}>Just Matcha</div>
                    <p style={{ fontSize: 13, color: '#9aaa90', maxWidth: 280 }}>Premium matcha drinks & pastries crafted to order—right here in the Philippines.</p>
                </div>
            </div>

            {/* Right panel */}
            <div style={{ background: '#f0ede6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 48px' }}>
                <div style={{ width: '100%', maxWidth: 340 }}>
                    <h2 style={{ fontSize: 22, fontWeight: 600, color: '#1a2e1a', marginBottom: 28 }}>Welcome back</h2>

                    {flash?.error && <div style={{ background: '#fee', border: '1px solid #fca', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#c33', marginBottom: 16 }}>{flash.error}</div>}

                    <form onSubmit={submit}>
                        <div style={{ marginBottom: 16 }}>
                            <label style={labelStyle}>Email</label>
                            <input type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputStyle} required />
                            {errors.email && <p style={{ color: '#c33', fontSize: 12, marginTop: 4 }}>{errors.email}</p>}
                        </div>
                        <div style={{ marginBottom: 20 }}>
                            <label style={labelStyle}>Password</label>
                            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} style={inputStyle} required />
                            {errors.password && <p style={{ color: '#c33', fontSize: 12, marginTop: 4 }}>{errors.password}</p>}
                        </div>
                        <button type="submit" disabled={loading}
                            className="w-full py-3.5 bg-green-700 hover:bg-green-600 active:bg-green-800 text-white border border-transparent rounded-lg font-medium text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? 'Logging in…' : 'Login'}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', fontSize: 12, color: '#888', margin: '16px 0' }}>or</div>
                    <Link href="/shop" className="block text-center py-3 border border-green-700/30 rounded-lg text-sm text-green-700 hover:bg-green-50 transition-all no-underline">
                        Continue as Guest
                    </Link>
                    <p style={{ textAlign: 'center', fontSize: 13, color: '#666', marginTop: 20 }}>
                        Don't have an account? <Link href="/register" style={{ color: '#2d4a2d' }}>Register</Link>
                    </p>
                    <Link href="/" style={{ display: 'block', textAlign: 'center', fontSize: 12, color: '#888', marginTop: 12, textDecoration: 'none' }}>← Back to Home</Link>
                </div>
            </div>
        </div>
    );
}