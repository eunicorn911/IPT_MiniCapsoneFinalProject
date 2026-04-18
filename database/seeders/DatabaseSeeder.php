<?php
namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use App\Models\Order;
use App\Models\Cart;
use App\Models\Review;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        User::firstOrCreate(
            ['email' => 'admin@justmatcha.com'],
            [
                'name'     => 'Admin',
                'password' => Hash::make('password'),
                'is_admin' => true,
            ]
        );

        // Test customer
        User::firstOrCreate(
            ['email' => 'maria@example.com'],
            [
                'name'     => 'Maria Santos',
                'password' => Hash::make('password'),
            ]
        );

        /**
         * SECTION IMAGE URLS
         * ==================
         * Easily paste and update image URLs below for different page sections.
         * No re-seeding needed - just edit the URL and refresh your browser!
         * 
         * After updating: php artisan migrate:fresh --seed
         */

        // Landing Page Images (Homepage)
        $sectionImages = [
            'landing' => [
                'hero_main'  => 'https://www.lebepur.com/magazin/wp-content/uploads/2023/04/Matcha-traditionell.jpg',
                'featured_1' => 'https://www.japannakama.co.uk/wp-content/uploads/2020/08/Matcha.webp',
                'featured_2' => 'https://image.shutterstock.com/image-photo/japanese-matcha-green-tea-powder-250nw-1512660392.jpg',
                'featured_3' => 'https://www.honestfoodtalks.com/wp-content/uploads/2023/06/How-to-make-matcha-green-tea.jpg',
            ],

            // Shop Category Page Images
            'shop_category' => [
                'matcha_powder'       => 'https://images.sellbrite.com/production/32906/MATCHA-O-8/f053c1bd-72d9-5319-a6dd-7d267ed87be5.jpg',
                'tools_accessories'   => 'http://cdn.shopify.com/s/files/1/1456/8506/products/20221016_sd_3955.jpg?v=1668735060',
                'gift_sets'           => 'https://m.media-amazon.com/images/I/61jmfyYcy9L._AC_SL1500_.jpg',
            ],

            // About Page Images
            'about' => [
                'our_story'  => 'https://images.unsplash.com/photo-1599599810694-e35a0fb59b91?w=800&h=500&fit=crop',
                'who_we_are' => '/images/who-we-are/hf_20260320_134042_1c244e2d-15d0-4504-add9-bd193f0e83b3.jpeg',
                'mission'    => 'https://thumbs.dreamstime.com/b/iced-matcha-latte-authentic-japanese-drink-glass-made-green-tea-powder-milk-wooden-table-selective-focus-popular-363858561.jpg',
            ],

            // Why Matcha Page Images
            'why_matcha' => [
                'health_benefits' => 'https://img.freepik.com/premium-photo/group-people-doing-yoga-nature-yoga-time-naturre-people-relaxing-nature_179935-45976.jpg',  // Local image - save your image here
                'energy_focus'    => 'https://mecenemarket.com/cdn/shop/articles/woman-post-workout-drinking-matcha_acc95bb2-58c2-4060-a43d-9bc1656ccc79_1200x.png?v=1743650041',      // Local image - save your image here
                'ritual_culture'  => 'https://thebestmatchapowder.com/wp-content/uploads/2023/12/How-To-Make-Matcha.jpg',    // Local image - save your image here
            ],
        ];

        // Store in cache so controllers can access them
        \Illuminate\Support\Facades\Cache::forever('section_images', $sectionImages);

        // Products
        $products = [
            [
                'name'              => 'Ceremonial Gold Tin (30g)',
                'slug'              => 'ceremonial-gold-tin-30g',
                'description'       => 'Our finest ceremonial-grade matcha, sourced directly from Uji, Japan. This premium powder boasts a vibrant emerald green color, smooth umami flavor, and a naturally sweet finish. Perfect for traditional preparation and daily rituals.',
                'short_description' => 'Premium ceremonial grade, smooth and earthy with sweet notes.',
                'price'             => 1299.00,
                'stock'             => 45,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://m.media-amazon.com/images/I/61N-6E5WZ8L.jpg',
            ],
            [
                'name'              => 'Everyday Classic Tin (30g)',
                'slug'              => 'everyday-classic-tin-30g',
                'description'       => 'A well-balanced matcha perfect for daily use. Enjoy it as a hot tea, iced latte, or in baked goods. Bright green color with mild bitterness and pleasant umami notes.',
                'short_description' => 'Perfect for daily matcha rituals.',
                'price'             => 899.00,
                'stock'             => 60,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://down-ph.img.susercontent.com/file/ph-11134207-7r98t-lq9ye7ur9n4f9e',
            ],
            [
                'name'              => 'Latte Blend Tin (30g)',
                'slug'              => 'latte-blend-tin-30g',
                'description'       => 'Specially blended for milk-based drinks. This matcha cuts through dairy beautifully with a bold, smooth flavor that shines in lattes, frappes, and smoothies.',
                'short_description' => 'Silkier profile, perfect for lattes and smoothies.',
                'price'             => 760.00,
                'stock'             => 3,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://mockupasia.com/cdn/shop/files/matcha-tin-can-mockup-MCH130.webp?v=1775268698&width=1946',
            ],
            [
                'name'              => 'Starter Light Tin (30g)',
                'slug'              => 'starter-light-tin-30g',
                'description'       => 'An entry-level matcha with a milder flavor profile. Great for beginners or those who prefer a gentler taste. Versatile for both drinks and cooking.',
                'short_description' => 'Gentle flavor, great for beginners.',
                'price'             => 599.00,
                'stock'             => 80,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://mizubatea.com/cdn/shop/files/P1000323-2.png?crop=center&height=1650&v=1770336077&width=1500',
            ],
            [
                'name'              => 'Refill Pouch Ceremonial (50g)',
                'slug'              => 'refill-pouch-ceremonial-50g',
                'description'       => 'Eco-friendly refill pouch for the Ceremonial Gold Tin. Larger quantity at better value. Same premium ceremonial-grade matcha in a resealable pouch.',
                'short_description' => 'Eco refill, more per each order.',
                'price'             => 1799.00,
                'stock'             => 25,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://mafiamatcha.com/cdn/shop/files/mafia-matcha-ceremonial-grade-matcha-100g-pouch-1..png?v=1773585824',
            ],
            [
                'name'              => 'Refill Pouch Classic (50g)',
                'slug'              => 'refill-pouch-classic-50g',
                'description'       => 'Economical refill pouch for everyday matcha drinkers. Same vibrant flavor as the Classic Tin but with 20g extra at a great value.',
                'short_description' => 'Economical refill option.',
                'price'             => 1199.00,
                'stock'             => 30,
                'category'          => 'Matcha Powder',
                'is_available'      => true,
                'image'             => 'https://www.matchadna.com/cdn/shop/files/00_Pouch16_US.jpg?v=1746606821',
            ],
            [
                'name'              => 'Bamboo Whisk Classic',
                'slug'              => 'bamboo-whisk-classic',
                'description'       => 'Handcrafted 80-prong bamboo chasen for whisking matcha to a smooth, frothy consistency. Traditional Japanese craftsmanship. Easy to clean, durable, and long-lasting with proper care.',
                'short_description' => 'Traditional handcrafted bamboo whisk.',
                'price'             => 350.00,
                'stock'             => 40,
                'category'          => 'Tools & Accessories',
                'is_available'      => true,
                'image'             => 'https://withmiles.com.au/cdn/shop/files/matcha-whisk-3-100-prong-new-1.jpg?v=1755566594',
            ],
            [
                'name'              => 'Bamboo Whisk Premium',
                'slug'              => 'bamboo-whisk-premium',
                'description'       => 'High-grade 100-prong chasen for the ultimate froth. Finer tines create a silkier, creamier matcha with less effort. Ideal for ceremonial-grade preparations.',
                'short_description' => 'Fine 100-prong, ultra-silky froth.',
                'price'             => 565.00,
                'stock'             => 20,
                'category'          => 'Tools & Accessories',
                'is_available'      => true,
                'image'             => 'https://matchabotanicals.com/cdn/shop/files/whiskecombox.jpg?v=1767859731',
            ],
            [
                'name'              => 'Matcha Ceramic Bowl',
                'slug'              => 'matcha-ceramic-bowl',
                'description'       => 'Hand-thrown ceramic chawan (tea bowl) in muted sage green. Wide, flat base allows proper whisking motion. Microwave and dishwasher safe. Each bowl is slightly unique due to handmade process.',
                'short_description' => 'Handmade ceramic chawan for authentic preparation.',
                'price'             => 890.00,
                'stock'             => 15,
                'category'          => 'Tools & Accessories',
                'is_available'      => true,
                'image'             => 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&h=500&fit=crop',
            ],
            [
                'name'              => 'Starter Gift Set',
                'slug'              => 'starter-gift-set',
                'description'       => 'Everything a matcha beginner needs: Ceremonial Gold Tin (30g), Bamboo Whisk Classic, Ceramic Bowl, and a Bamboo Scoop. Beautifully packaged in a gift-ready box with a brewing guide card.',
                'short_description' => 'Bowl + Bamboo Whisk + Scoop — Perfect for beginners.',
                'price'             => 1299.00,
                'stock'             => 12,
                'category'          => 'Gift Sets',
                'is_available'      => true,
                'image'             => 'https://www.toponetea.com/cdn/shop/files/1_9e8ad1ef-9da8-4d05-a418-387eb2fad49e.jpg?v=1710659059&width=1445',
            ],
            [
                'name'              => 'Premium Ritual Set',
                'slug'              => 'premium-ritual-set',
                'description'       => 'The ultimate matcha gift set: Premium Ceramic Bowl, Bamboo Whisk Premium, Bamboo Scoop, Ceremonial Gold Tin (30g), and a 30-Day Ritual Journal. For the dedicated matcha lover in your life.',
                'short_description' => 'Premium Bowl + 30g Bag + Ritual Journal.',
                'price'             => 1750.00,
                'stock'             => 0,
                'category'          => 'Gift Sets',
                'is_available'      => true,
                'image'             => 'https://thematchaclub.co.nz/cdn/shop/files/tmc_web_022.jpg?v=1750059364',
            ],
        ];

        // Create products
        foreach ($products as $data) {
            Product::firstOrCreate(
                ['slug' => $data['slug']],
                $data
            );
        }

        // Additional test customers
        $customers = [
            [
                'name'     => 'Juan dela Cruz',
                'email'    => 'juan@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name'     => 'Ana Reyes',
                'email'    => 'ana@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name'     => 'Carlos Mendoza',
                'email'    => 'carlos@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name'     => 'Sofia Lim',
                'email'    => 'sofia@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name'     => 'Roberto Santos',
                'email'    => 'roberto@example.com',
                'password' => Hash::make('password'),
            ],
        ];

        foreach ($customers as $customer) {
            User::firstOrCreate(
                ['email' => $customer['email']],
                $customer
            );
        }

        $this->call([
            RolePermissionSeeder::class,
            // Add your seeders here
        ]);

        // Get all users (excluding admin) and products for order creation
        $allUsers = User::where('is_admin', false)->get();
        $allProducts = Product::all();

        // Create sample orders
        $statuses = ['pending', 'completed', 'cancelled'];
        $paymentMethods = ['gcash', 'maya', 'credit_card', 'bank_transfer'];

        foreach ($allUsers as $user) {
            // Each customer gets 2-4 orders
            $orderCount = rand(2, 4);
            
            for ($i = 0; $i < $orderCount; $i++) {
                // Select 1-3 random products for this order
                $orderProducts = $allProducts->random(rand(1, 3));
                $items = [];
                $subtotal = 0;

                foreach ($orderProducts as $product) {
                    $quantity = rand(1, 3);
                    $items[] = [
                        'product_id' => $product->id,
                        'name' => $product->name,
                        'price' => $product->price,
                        'quantity' => $quantity,
                        'subtotal' => $product->price * $quantity,
                    ];
                    $subtotal += $product->price * $quantity;
                }

                $shippingFee = rand(50, 150);
                $total = $subtotal + $shippingFee;

                Order::create([
                    'user_id' => $user->id,
                    'order_number' => Order::generateOrderNumber(),
                    'subtotal' => $subtotal,
                    'shipping_fee' => $shippingFee,
                    'total' => $total,
                    'status' => $statuses[array_rand($statuses)],
                    'payment_method' => $paymentMethods[array_rand($paymentMethods)],
                    'shipping_address' => [
                        'street' => fake()->streetAddress(),
                        'city' => 'Manila',
                        'province' => 'Metro Manila',
                        'postal_code' => fake()->postcode(),
                        'phone' => fake()->phoneNumber(),
                    ],
                    'items' => $items,
                    'notes' => rand(0, 3) ? null : fake()->sentence(),
                    'created_at' => now()->subDays(rand(1, 30)),
                ]);
            }
        }

        // Create sample cart data for some users
        foreach ($allUsers->take(3) as $user) {
            // Some users have items in cart
            $cartProducts = $allProducts->random(rand(1, 2));
            $cartItems = [];

            foreach ($cartProducts as $product) {
                $cartItems[] = [
                    'product_id' => $product->id,
                    'quantity' => rand(1, 2),
                ];
            }

            Cart::create([
                'user_id' => $user->id,
                'items' => $cartItems,
                'created_at' => now()->subHours(rand(1, 24)),
            ]);
        }

        // Sample Reviews
        $sampleReviews = [
            [
                'user_id' => 2, // Maria Santos
                'product_id' => 1, // Ceremonial Gold Tin
                'rating' => 5,
                'comment' => 'Absolutely premium quality! The color is vibrant green and the taste is incredibly smooth with no bitterness. Perfect for my morning ritual.',
            ],
            [
                'user_id' => 3, // Juan dela Cruz
                'product_id' => 1,
                'rating' => 4,
                'comment' => 'Great matcha! Love the authentic taste. A bit pricey but worth it for the quality. Will definitely buy again.',
            ],
            [
                'user_id' => 4, // Ana Reyes
                'product_id' => 2, // Everyday Classic Tin
                'rating' => 5,
                'comment' => 'Perfect daily matcha! Great value for money and excellent quality. I use it every morning for my lattes.',
            ],
            [
                'user_id' => 5, // Carlos Mendoza
                'product_id' => 3, // Latte Blend Tin
                'rating' => 4,
                'comment' => 'Excellent for lattes! Blends perfectly with milk and has a rich flavor. My go-to for afternoon matcha lattes.',
            ],
            [
                'user_id' => 6, // Sofia Lim
                'product_id' => 4, // Starter Light Tin
                'rating' => 3,
                'comment' => 'Good for beginners! Mild flavor and easy to prepare. Great introduction to matcha without being overwhelming.',
            ],
            [
                'user_id' => 2, // Maria Santos
                'product_id' => 7, // Bamboo Whisk Classic
                'rating' => 5,
                'comment' => 'Traditional craftsmanship at its finest! Creates the perfect froth every time. Essential for proper matcha preparation.',
            ],
        ];

        foreach ($sampleReviews as $reviewData) {
            Review::create($reviewData);
        }

        /**
         * HOW TO USE SECTION IMAGES IN YOUR CONTROLLERS:
         * ==============================================
         * In your controller (e.g., LandingController, AboutController):
         * 
         * Example for Landing Page:
         *     return Inertia::render('Landing', [
         *         'sectionImages' => $sectionImages,
         *         'featuredProducts' => $featuredProducts,
         *     ]);
         * 
         * Example for About Page:
         *     return Inertia::render('About', [
         *         'sectionImages' => $sectionImages['about'],
         *     ]);
         * 
         * Then in your React components, access like:
         *     props.sectionImages.hero_main
         *     props.sectionImages.our_story
         *     props.sectionImages.who_we_are
         */
    }
}