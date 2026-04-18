<?php
/**
 * Section Images Configuration
 * ============================
 * All images for different page sections are centralized here.
 * 
 * HOW TO ADD NEW SECTIONS:
 * 1. Add new section key below (e.g., 'blog')
 * 2. Create controller: app/Http/Controllers/YourController.php
 * 3. Use in controller: $images = config('section-images.your_section')
 * 4. Pass to React: Inertia::render('YourPage', ['sectionImages' => $images])
 * 5. No need to re-seed! Images load instantly on refresh.
 * 
 * CURRENT MAPPINGS:
 * - 'landing'        -> HomeController (Homepage)
 * - 'shop_category'  -> ProductController (Shop page)
 * - 'about'          -> AboutController (About page)
 * - 'why_matcha'     -> WhyMatchaController (Why Matcha page)
 */

return [
    // Homepage Hero + Featured Images
    'landing' => [
        'hero_main'     => 'https://www.lebepur.com/magazin/wp-content/uploads/2023/04/Matcha-traditionell.jpg',
        'featured_1'    => 'https://www.japannakama.co.uk/wp-content/uploads/2020/08/Matcha.webp',
        'featured_2'    => 'https://image.shutterstock.com/image-photo/japanese-matcha-green-tea-powder-250nw-1512660392.jpg',
        'featured_3'    => 'https://www.honestfoodtalks.com/wp-content/uploads/2023/06/How-to-make-matcha-green-tea.jpg',
    ],

    // Shop/Products Category Showcase
    'shop_category' => [
        'matcha_powder'       => 'https://images.sellbrite.com/production/32906/MATCHA-O-8/f053c1bd-72d9-5319-a6dd-7d267ed87be5.jpg',
        'tools_accessories'   => 'http://cdn.shopify.com/s/files/1/1456/8506/products/20221016_sd_3955.jpg?v=1668735060',
        'gift_sets'           => 'https://m.media-amazon.com/images/I/61jmfyYcy9L._AC_SL1500_.jpg',
    ],

    // About Page Sections
    'about' => [
        'our_story'     => 'https://images.unsplash.com/photo-1599599810694-e35a0fb59b91?w=800&h=500&fit=crop',
        'who_we_are'    => '/images/who-we-are/hf_20260320_134042_1c244e2d-15d0-4504-add9-bd193f0e83b3.jpeg',
        'mission'       => 'https://images.unsplash.com/photo-1615485290382-efd5ff5b3a1d?w=800&h=500&fit=crop',
    ],

    // Why Matcha Page Sections
    'why_matcha' => [
        'health_benefits' => 'https://img.freepik.com/premium-photo/group-people-doing-yoga-nature-yoga-time-naturre-people-relaxing-nature_179935-45976.jpg',
        'energy_focus'    => 'https://mecenemarket.com/cdn/shop/articles/woman-post-workout-drinking-matcha_acc95bb2-58c2-4060-a43d-9bc1656ccc79_1200x.png?v=1743650041',
        'ritual_culture'  => 'https://thebestmatchapowder.com/wp-content/uploads/2023/12/How-To-Make-Matcha.jpg',
    ],
];

