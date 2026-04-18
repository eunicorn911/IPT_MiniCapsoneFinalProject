import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import ButtonLink from '../Components/ButtonLink';

const REVIEWS = [
    { name: 'Tanya M.',     stars: 5, text: '"Clean & Premium Quality! The color is vibrant green, the taste is smooth with no bitterness, and it mixes well with both hot and cold drinks. 10/10!"' },
    { name: 'April Marie',  stars: 5, text: '"Fast Shipping & Packaging! It arrived fresh and exactly as ordered. Definitely buying again and will recommend Just Matcha to friends!"' },
    { name: 'Megs',         stars: 5, text: '"Authentic Taste. Incredibly authentic—rich, slightly sweet, and never bitter. It reminds me of the matcha I had in Japan."' },
];

const CATEGORIES = [
    { name: 'Matcha Powder',       slug: 'Matcha Powder',       emoji: '🍵' },
    { name: 'Tools & Accessories', slug: 'Tools & Accessories', emoji: '🎋' },
    { name: 'Gift Sets',           slug: 'Gift Sets',           emoji: '🎁' },
];

export default function Landing({ sectionImages = {}, featuredProducts = [], categories = [] }) {
    return (
        <MainLayout>
            {/* Hero */}
            <section className="relative overflow-hidden" style={{ minHeight: 520 }}>
                {sectionImages.hero_main && (
                    <img 
                        src={sectionImages.hero_main} 
                        alt="Hero" 
                        className="absolute inset-0 w-full h-full object-cover" 
                    />
                )}
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="inline-block text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-6"
                            style={{ border: '0.5px solid rgba(143,188,143,0.3)', color: '#8fbc8f' }}>
                            Premium Ceremonial Matcha
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                            Elevate Your<br /><em className="italic" style={{ color: '#8fbc8f' }}>Daily Ritual</em><br />with Matcha
                        </h1>
                        <p className="text-base mb-8 leading-relaxed max-w-md" style={{ color: '#9aaa90' }}>
                            Ceremonial-grade matcha sourced directly from Uji, Japan—for moments of stillness, vibrant energy, and mindful pleasure.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <ButtonLink href="/shop" variant="primary" size="lg">
                                Shop the Collection →
                            </ButtonLink>
                            <button
                                onClick={() => {
                                    const brewGuide = document.getElementById('brew-guide');
                                    if (brewGuide) {
                                        brewGuide.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                                className="px-8 py-3 rounded-xl font-semibold text-base transition-all"
                                style={{ background: 'rgba(255,255,255,0.1)', color: '#f5f0e8', border: '0.5px solid rgba(255,255,255,0.2)', cursor: 'pointer' }}
                            >
                                Brew Guide
                            </button>
                        </div>
                    </div>
                    {sectionImages.featured_1 || sectionImages.featured_2 || sectionImages.featured_3 ? (
                        <div className="hidden md:grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                            {sectionImages.featured_1 && (
                                <div className="col-span-2 h-52 rounded-2xl overflow-hidden">
                                    <img src={sectionImages.featured_1} alt="Featured 1" className="w-full h-full object-cover" />
                                </div>
                            )}
                            {sectionImages.featured_2 && (
                                <div className="h-40 rounded-xl overflow-hidden">
                                    <img src={sectionImages.featured_2} alt="Featured 2" className="w-full h-full object-cover" />
                                </div>
                            )}
                            {sectionImages.featured_3 && (
                                <div className="h-40 rounded-xl overflow-hidden">
                                    <img src={sectionImages.featured_3} alt="Featured 3" className="w-full h-full object-cover" />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="hidden md:grid grid-cols-2 gap-3">
                            <div className="col-span-2 h-52 rounded-2xl flex items-center justify-center text-6xl"
                                style={{ background: 'linear-gradient(135deg,rgba(74,124,74,0.4),rgba(45,74,45,0.6))' }}>🍵</div>
                            <div className="h-32 rounded-xl flex items-center justify-center text-4xl"
                                style={{ background: 'rgba(74,124,74,0.2)' }}>🌿</div>
                            <div className="h-32 rounded-xl flex items-center justify-center text-4xl"
                                style={{ background: 'rgba(74,124,74,0.15)' }}>🥣</div>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-12">
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9aaa90' }}>Our Selection</p>
                    <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Featured <em className="italic" style={{ color: '#8fbc8f' }}>Products</em>
                    </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {featuredProducts.length > 0 ? featuredProducts.map(product => (
                        <div key={product.id} className="rounded-2xl overflow-hidden transition-transform hover:-translate-y-1"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <div className="h-52 flex items-center justify-center text-5xl"
                                style={{ background: 'linear-gradient(135deg,#2d4a2d,#1a3a1a)' }}>
                                {product.image_url ? <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" /> : '🍵'}
                            </div>
                            <div className="p-5">
                                <p className="text-xs mb-1" style={{ color: '#9aaa90' }}>{product.category}</p>
                                <h3 className="font-semibold mb-2 text-base" style={{ color: '#f5f0e8' }}>{product.name}</h3>
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold" style={{ color: '#8fbc8f' }}>₱{Number(product.price).toLocaleString()}</span>
                                    <Link href={`/shop/${product.slug}`} className="text-xs px-4 py-2 rounded-lg"
                                        style={{ background: 'rgba(74,124,74,0.25)', border: '0.5px solid rgba(74,124,74,0.4)', color: '#8fbc8f' }}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <p className="col-span-3 text-center" style={{ color: '#9aaa90' }}>No featured products yet.</p>
                    )}
                </div>
                <div className="text-center mt-10">
                    <ButtonLink href="/shop" variant="secondary" size="lg">
                        View All Products →
                    </ButtonLink>
                </div>
            </section>

            {/* Category Highlights */}
            {(sectionImages?.matcha_powder || sectionImages?.tools_accessories || sectionImages?.gift_sets) && (
            <section className="py-16" style={{ background: 'rgba(0,0,0,0.2)' }}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9aaa90' }}>Browse</p>
                        <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                            Shop by <em className="italic" style={{ color: '#8fbc8f' }}>Category</em>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {sectionImages?.matcha_powder && (
                            <Link href="/shop?category=Matcha Powder"
                                className="relative rounded-xl overflow-hidden cursor-pointer group h-48 md:h-64 block">
                                <img src={sectionImages.matcha_powder} alt="Matcha Powder" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-end p-4">
                                    <h3 style={{ color: '#f5f0e8', fontWeight: 600, fontSize: 18 }}>🍵 Matcha Powder</h3>
                                </div>
                            </Link>
                        )}
                        {sectionImages?.tools_accessories && (
                            <Link href="/shop?category=Tools & Accessories"
                                className="relative rounded-xl overflow-hidden cursor-pointer group h-48 md:h-64 block">
                                <img src={sectionImages.tools_accessories} alt="Tools & Accessories" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-end p-4">
                                    <h3 style={{ color: '#f5f0e8', fontWeight: 600, fontSize: 18 }}>🎋 Tools & Accessories</h3>
                                </div>
                            </Link>
                        )}
                        {sectionImages?.gift_sets && (
                            <Link href="/shop?category=Gift Sets"
                                className="relative rounded-xl overflow-hidden cursor-pointer group h-48 md:h-64 block">
                                <img src={sectionImages.gift_sets} alt="Gift Sets" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-end p-4">
                                    <h3 style={{ color: '#f5f0e8', fontWeight: 600, fontSize: 18 }}>🎁 Gift Sets</h3>
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
            </section>
            )}

            {/* Brew Guide */}
            <section id="brew-guide" className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Perfect <em className="italic" style={{ color: '#8fbc8f' }}>Brew Guide</em>
                    </h2>
                    <p className="text-base" style={{ color: '#9aaa90' }}>
                        Master the art of traditional matcha preparation with our step-by-step guide
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {/* Step 1 */}
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-bold"
                            style={{ background: 'rgba(74,124,74,0.2)', color: '#8fbc8f', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                            1
                        </div>
                        <h3 className="font-semibold mb-2" style={{ color: '#f5f0e8' }}>Prepare Tools</h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>
                            Gather your matcha bowl (chawan), bamboo whisk (chasen), and sifter. Warm the bowl with hot water.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-bold"
                            style={{ background: 'rgba(74,124,74,0.2)', color: '#8fbc8f', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                            2
                        </div>
                        <h3 className="font-semibold mb-2" style={{ color: '#f5f0e8' }}>Sift Matcha</h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>
                            Sift 1-2 bamboo scoops (1-2g) of matcha through a fine mesh sieve to prevent clumps.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-bold"
                            style={{ background: 'rgba(74,124,74,0.2)', color: '#8fbc8f', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                            3
                        </div>
                        <h3 className="font-semibold mb-2" style={{ color: '#f5f0e8' }}>Add Water</h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>
                            Pour 70-80ml of water (not boiling, around 70-80°C) over the sifted matcha.
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-bold"
                            style={{ background: 'rgba(74,124,74,0.2)', color: '#8fbc8f', border: '0.5px solid rgba(74,124,74,0.3)' }}>
                            4
                        </div>
                        <h3 className="font-semibold mb-2" style={{ color: '#f5f0e8' }}>Whisk Vigorously</h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>
                            Whisk in a "W" motion for 30-60 seconds until frothy and smooth.
                        </p>
                    </div>
                </div>

                {/* Tips Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                        <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: '#f5f0e8' }}>
                            <span className="text-xl"> pro tips</span>
                        </h3>
                        <ul className="space-y-2 text-sm" style={{ color: '#9aaa90' }}>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#8fbc8f' }}>+</span>
                                Use water that's 70-80°C (160-175°F) - never boiling
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#8fbc8f' }}>+</span>
                                Hold the whisk at a 45° angle for best froth
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#8fbc8f' }}>+</span>
                                Sift matcha every time for smooth texture
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#8fbc8f' }}>+</span>
                                Drink immediately while fresh and frothy
                            </li>
                        </ul>
                    </div>

                    <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                        <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: '#f5f0e8' }}>
                            <span className="text-xl"> common mistakes</span>
                        </h3>
                        <ul className="space-y-2 text-sm" style={{ color: '#9aaa90' }}>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#e07070' }}>×</span>
                                Using boiling water (bitter taste)
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#e07070' }}>×</span>
                                Not sifting the matcha (clumps)
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#e07070' }}>×</span>
                                Whisking in circles (no froth)
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: '#e07070' }}>×</span>
                                Using too much water (diluted flavor)
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Brewing Methods */}
                <div className="text-center">
                    <h3 className="text-xl font-semibold mb-8" style={{ color: '#f5f0e8' }}>Popular Brewing Methods</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <h4 className="font-semibold mb-3" style={{ color: '#8fbc8f' }}>Usucha (Thin)</h4>
                            <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>Light, frothy, and refreshing</p>
                            <div className="text-xs" style={{ color: '#c8a96e' }}>
                                <p>1g matcha + 70ml water</p>
                                <p>Perfect for daily enjoyment</p>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <h4 className="font-semibold mb-3" style={{ color: '#8fbc8f' }}>Koicha (Thick)</h4>
                            <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>Rich, concentrated, and meditative</p>
                            <div className="text-xs" style={{ color: '#c8a96e' }}>
                                <p>2-4g matcha + 50ml water</p>
                                <p>Traditional ceremony style</p>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <h4 className="font-semibold mb-3" style={{ color: '#8fbc8f' }}>Matcha Latte</h4>
                            <p className="text-sm mb-3" style={{ color: '#9aaa90' }}>Creamy, smooth, and modern</p>
                            <div className="text-xs" style={{ color: '#c8a96e' }}>
                                <p>1g matcha + warm milk</p>
                                <p>Popular café favorite</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reviews */}
            <section id="reviews" className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Customer <em className="italic" style={{ color: '#8fbc8f' }}>Reviews</em>
                    </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {REVIEWS.map((r, i) => (
                        <div key={i} className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)' }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                                    style={{ background: 'rgba(74,124,74,0.3)', color: '#8fbc8f' }}>
                                    {r.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold" style={{ color: '#f5f0e8' }}>{r.name}</p>
                                    <p className="text-xs" style={{ color: '#c8a96e' }}>{'★'.repeat(r.stars)}</p>
                                </div>
                            </div>
                            <p className="text-sm leading-relaxed" style={{ color: '#9aaa90' }}>{r.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20" style={{ background: 'linear-gradient(135deg,rgba(74,124,74,0.15),rgba(45,74,45,0.1))' }}>
                <div className="max-w-3xl mx-auto text-center px-6">
                    <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
                        Ready to Experience Premium Matcha?
                    </h2>
                    <p className="mb-8 text-base" style={{ color: '#9aaa90' }}>
                        Join thousands of matcha lovers who start their day with Just Matcha.
                    </p>
                    <ButtonLink href="/shop" variant="primary" size="lg">
                        Shop Now →
                    </ButtonLink>
                </div>
            </section>
        </MainLayout>
    );
}