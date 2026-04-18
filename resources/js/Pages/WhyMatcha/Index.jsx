import MainLayout from '../../Layouts/MainLayout';

export default function WhyMatcha({ sectionImages = {} }) {
    return (
        <MainLayout>
            <div style={{ background: '#0f1f0f', minHeight: '100vh' }}>
                {/* Hero */}
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 48, fontWeight: 700, color: '#f5f0e8', marginBottom: 16 }}>
                        Why <em style={{ color: '#8fbc8f' }}>Matcha?</em>
                    </h1>
                    <p style={{ fontSize: 18, color: '#9aaa90', maxWidth: 600, margin: '0 auto' }}>
                        Discover the science and tradition behind matcha's remarkable benefits
                    </p>
                </div>

                {/* Images Section */}
                <div className="max-w-6xl mx-auto px-6 py-20 space-y-16">
                    {/* Health Benefits */}
                    {sectionImages.health_benefits && (
                        <div>
                            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 12 }}>
                                Health Benefits
                            </h2>
                            <div style={{ minHeight: 400, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <img src={sectionImages.health_benefits} alt="Health Benefits" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        </div>
                    )}

                    {/* Energy & Focus */}
                    {sectionImages.energy_focus && (
                        <div>
                            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 12 }}>
                                Energy & Focus
                            </h2>
                            <div style={{ minHeight: 400, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <img src={sectionImages.energy_focus} alt="Energy & Focus" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        </div>
                    )}

                    {/* Ritual & Culture */}
                    {sectionImages.ritual_culture && (
                        <div>
                            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#f5f0e8', marginBottom: 12 }}>
                                Ritual & Culture
                            </h2>
                            <div style={{ minHeight: 400, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <img src={sectionImages.ritual_culture} alt="Ritual & Culture" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
