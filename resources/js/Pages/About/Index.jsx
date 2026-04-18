import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function About(props) {
    const sectionImages = props.sectionImages || {};
    const whyMatchaImages = props.whyMatchaImages || {};
    return (
        <MainLayout>
            <div style={{ background: '#0f1f0f' }}>
                {/* Hero Section */}
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 48, fontWeight: 700, color: '#f5f0e8', marginBottom: 16 }}>
                        Our Story
                    </h1>
                    <p style={{ fontSize: 18, color: '#9aaa90', maxWidth: 600, margin: '0 auto 32px' }}>
                        From humble beginnings in the Philippines to premium matcha for the world
                    </p>
                </div>

                {/* Story Section */}
                <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div style={{ fontSize: 64, marginBottom: 16 }}>🍵</div>
                        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 16 }}>
                            Who We Are
                        </h2>
                        <p style={{ fontSize: 16, color: '#9aaa90', lineHeight: 1.8, marginBottom: 12 }}>
                            Just Matcha is more than a brand—it's a celebration of tradition and innovation. We began with a simple belief: premium matcha should be accessible to everyone, regardless of where they live.
                        </p>
                        <p style={{ fontSize: 16, color: '#9aaa90', lineHeight: 1.8 }}>
                            Direct partnerships with matcha farmers in Uji, Japan, ensure every product meets rigorous quality standards. We're committed to bringing authentic, ceremonial-grade matcha directly to matcha enthusiasts across the Philippines and beyond.
                        </p>
                    </div>
                    <div style={{ minHeight: 500, background: 'linear-gradient(135deg, #2d4a2d, #1a3a1a)', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                        {sectionImages.who_we_are ? (
                            <img src={sectionImages.who_we_are} alt="Who We Are" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        ) : (
                            <div style={{ fontSize: 120 }}>🌿</div>
                        )}
                    </div>
                </div>

                {/* Values */}
                <div className="max-w-6xl mx-auto px-6 py-16">
                    <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 32, textAlign: 'center' }}>
                        Our Values
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: '✨', title: 'Quality First', desc: 'Every product is carefully selected for purity, color, and flavor' },
                            { icon: '🌏', title: 'Sustainability', desc: 'We support eco-friendly farming practices and sustainable packaging' },
                            { icon: '💚', title: 'Community', desc: 'Building a global community of mindful matcha lovers' }
                        ].map((value, i) => (
                            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: 24, textAlign: 'center' }}>
                                <div style={{ fontSize: 48, marginBottom: 12 }}>{value.icon}</div>
                                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#8fbc8f', marginBottom: 8 }}>
                                    {value.title}
                                </h3>
                                <p style={{ fontSize: 14, color: '#9aaa90', lineHeight: 1.6 }}>
                                    {value.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Why Matcha Section */}
                <div className="max-w-6xl mx-auto px-6 py-20">
                    <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 32, textAlign: 'center' }}>
                        Why Matcha?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Health Benefits */}
                        {whyMatchaImages.health_benefits && (
                            <div className="h-full">
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#f5f0e8', marginBottom: 12, textAlign: 'center' }}>
                                    Health Benefits
                                </h3>
                                <div style={{ height: 280, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <img src={whyMatchaImages.health_benefits} alt="Health Benefits" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        )}

                        {/* Energy & Focus */}
                        {whyMatchaImages.energy_focus && (
                            <div className="h-full">
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#f5f0e8', marginBottom: 12, textAlign: 'center' }}>
                                    Energy & Focus
                                </h3>
                                <div style={{ height: 280, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <img src={whyMatchaImages.energy_focus} alt="Energy & Focus" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        )}

                        {/* Ritual & Culture */}
                        {whyMatchaImages.ritual_culture && (
                            <div className="h-full">
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#f5f0e8', marginBottom: 12, textAlign: 'center' }}>
                                    Ritual & Culture
                                </h3>
                                <div style={{ height: 280, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <img src={whyMatchaImages.ritual_culture} alt="Ritual & Culture" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 16 }}>
                        Experience the Difference
                    </h2>
                    <p style={{ fontSize: 16, color: '#9aaa90', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
                        Start your matcha journey today with authentic, premium matcha sourced directly from Japan.
                    </p>
                    <Link href="/shop" className="inline-block px-8 py-4 rounded-xl font-semibold text-white border border-transparent transition-all"
                        style={{ background: '#4a7c4a' }}
                        onMouseEnter={e => e.target.style.background = '#3a6c3a'}
                        onMouseLeave={e => e.target.style.background = '#4a7c4a'}>
                        Shop Now
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
