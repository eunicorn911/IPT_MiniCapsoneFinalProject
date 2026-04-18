# Section Images Configuration Guide

This guide explains how to customize images for different page sections in the Just Matcha application.

## Available Sections

All section image URLs are defined in **`database/seeders/DatabaseSeeder.php`** in the `$sectionImages` array.

### 1. Landing Page (`landing`)
Images for the homepage hero section and featured areas:
- `hero_main` - Main hero banner image (recommended: 1200x600px)
- `featured_1` - Featured area 1 (recommended: 600x600px)
- `featured_2` - Featured area 2 (recommended: 600x600px)

### 2. Shop Category Page (`shop_category`)
Category showcase images on the shop/products page:
- `matcha_powder` - Matcha Powder category image (recommended: 600x400px)
- `tools_accessories` - Tools & Accessories category image (recommended: 600x400px)
- `gift_sets` - Gift Sets category image (recommended: 600x400px)

### 3. About Page (`about`)
Images for different sections of the About page:
- `our_story` - Our Story section (recommended: 800x500px)
- `who_we_are` - Who We Are section (recommended: 800x500px)
- `mission` - Mission/Values section (recommended: 800x500px)

### 4. Why Matcha Page (`why_matcha`)
Banner images for the Why Matcha page sections:
- `health_benefits` - Health Benefits banner (recommended: 1200x400px)
- `energy_focus` - Energy & Focus banner (recommended: 1200x400px)
- `ritual_culture` - Ritual & Culture banner (recommended: 1200x400px)

## How to Update Images

1. Open [database/seeders/DatabaseSeeder.php](DatabaseSeeder.php)
2. Find the `$sectionImages` array (starts around line 28)
3. Replace the URLs with your preferred images
4. Run the seeder to apply changes (if using in a controller):
   ```bash
   php artisan migrate:fresh --seed
   ```

## How to Use in Controllers

### Example: Landing Controller
```php
<?php
use Inertia\Inertia;

class LandingController extends Controller
{
    public function __invoke()
    {
        $sectionImages = [
            'landing' => [
                'hero_main'     => 'https://your-image-url.jpg',
                'featured_1'    => 'https://your-image-url.jpg',
                'featured_2'    => 'https://your-image-url.jpg',
            ],
        ];

        return Inertia::render('Landing', [
            'sectionImages' => $sectionImages['landing'],
        ]);
    }
}
```

### Example: About Controller
```php
<?php
use Inertia\Inertia;

class AboutController extends Controller
{
    public function __invoke()
    {
        $sectionImages = [
            'about' => [
                'our_story'  => 'https://your-image-url.jpg',
                'who_we_are' => 'https://your-image-url.jpg',
                'mission'    => 'https://your-image-url.jpg',
            ],
        ];

        return Inertia::render('About', [
            'sectionImages' => $sectionImages['about'],
        ]);
    }
}
```

## How to Use in React Components

Once passed via Inertia, access images in your React components:

```jsx
export default function Landing({ sectionImages }) {
    return (
        <div>
            <img src={sectionImages.hero_main} alt="Hero" />
            <img src={sectionImages.featured_1} alt="Featured 1" />
            <img src={sectionImages.featured_2} alt="Featured 2" />
        </div>
    );
}
```

## Image URL Sources

You can use images from:
- **Unsplash**: `https://images.unsplash.com/photo-XXXXXXXXX?w=800&h=600&fit=crop`
- **Your Own Server**: `/images/my-image.jpg` (place in `public/images/`)
- **Other CDNs**: Any publicly accessible image URL

## Quick Reference

| Section | Key | Use Case | Size |
|---------|-----|----------|------|
| Landing | `hero_main` | Homepage hero banner | 1200x600 |
| Landing | `featured_1` | Featured products area | 600x600 |
| Landing | `featured_2` | Featured products area | 600x600 |
| Shop | `matcha_powder` | Product category | 600x400 |
| Shop | `tools_accessories` | Product category | 600x400 |
| Shop | `gift_sets` | Product category | 600x400 |
| About | `our_story` | Story section | 800x500 |
| About | `who_we_are` | Team section | 800x500 |
| About | `mission` | Mission section | 800x500 |
| Why Matcha | `health_benefits` | Banner section | 1200x400 |
| Why Matcha | `energy_focus` | Banner section | 1200x400 |
| Why Matcha | `ritual_culture` | Banner section | 1200x400 |
