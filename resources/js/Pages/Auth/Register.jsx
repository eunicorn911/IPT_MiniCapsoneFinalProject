import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Register() {
    const { errors } = usePage().props;
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [loading, setLoading] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        setLoading(true);
        router.post('/register', form, { onFinish: () => setLoading(false) });
    };

    const inputStyle = { width: '100%', padding: '11px 14px', borderRadius: 8, fontSize: 14, outline: 'none', background: 'white', border: '1px solid rgba(74,124,74,0.2)', color: '#1a2e1a', fontFamily: 'DM Sans, sans-serif' };
    const labelStyle = { display: 'block', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#4a7c4a', marginBottom: 6 };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', fontFamily: 'DM Sans, sans-serif' }}>
            <div style={{ background: 'linear-gradient(160deg,#1a3020,#0f1f15)', display: 'flex', alignItems: 'flex-end', padding: '48px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: 140, opacity: 0.12, pointerEvents: 'none' }}>🌿</div>
                <div style={{ position: 'relative' }}>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: '#f5f0e8', marginBottom: 8 }}>Join Just Matcha</div>
                    <p style={{ fontSize: 13, color: '#9aaa90', maxWidth: 280 }}>Create an account to track orders, save favorites, and order ahead.</p>
                </div>
            </div>
            <div style={{ background: '#faf8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 48px' }}>
                <div style={{ width: '100%', maxWidth: 340 }}>
                    <h2 style={{ fontSize: 22, fontWeight: 600, color: '#1a2e1a', marginBottom: 24 }}>Create your account</h2>
                    <form onSubmit={submit}>
                        {[
                            ['name', 'Full Name', 'text', 'Maria Santos'],
                            ['email', 'Email', 'email', 'you@mail.com'],
                            ['password', 'Password', 'password', 'Minimum 8 characters'],
                            ['password_confirmation', 'Confirm Password', 'password', 'Repeat your password'],
                        ].map(([key, label, type, placeholder]) => (
                            <div key={key} style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>{label}</label>
                                <input type={type} placeholder={placeholder}
                                    value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                                    style={inputStyle} required />
                                {errors[key] && <p style={{ color: '#c33', fontSize: 12, marginTop: 4 }}>{errors[key]}</p>}
                            </div>
                        ))}
                        <button type="submit" disabled={loading}
                            className="w-full py-3.5 bg-green-700 hover:bg-green-600 active:bg-green-800 text-white border border-transparent rounded-lg font-medium text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? 'Creating…' : 'Create Account'}
                        </button>
                    </form>
                    <p style={{ textAlign: 'center', fontSize: 13, color: '#666', marginTop: 20 }}>
                        Already have an account? <Link href="/login" style={{ color: '#2d4a2d' }}>Login</Link>
                    </p>
                    <Link href="/" style={{ display: 'block', textAlign: 'center', fontSize: 12, color: '#888', marginTop: 12, textDecoration: 'none' }}>← Back to Home</Link>
                </div>
            </div>
        </div>
    );
}