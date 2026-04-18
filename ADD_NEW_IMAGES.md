# How to Add New Image Sections

## Quick Summary
All section images are stored in **`config/section-images.php`**. Each page pulls images from there automatically.

**No re-seeding needed!** Just edit the config and refresh your browser.

---

## Current Setup

| Page | Config Key | Controller | Route |
|------|-----------|-----------|-------|
| Homepage | `landing` | HomeController | `/` |
| Shop | `shop_category` | ProductController | `/shop` |
| About | `about` | AboutController | `/about` |
| Why Matcha | `why_matcha` | WhyMatchaController | `/why-matcha` |

---

## To Add a New Section

### Step 1: Add Images to Config
Edit `config/section-images.php` and add a new section:

```php
'blog' => [
    'hero'      => 'https://your-image-url-1.jpg',
    'featured'  => 'https://your-image-url-2.jpg',
    'sidebar'   => 'https://your-image-url-3.jpg',
],
```

### Step 2: Create a Controller
Create `app/Http/Controllers/BlogController.php`:

```php
<?php
namespace App\Http\Controllers;

use Inertia\Inertia;

class BlogController extends Controller
{
    public function index()
    {
        $sectionImages = config('section-images.blog');

        return Inertia::render('Blog/Index', [
            'sectionImages' => $sectionImages,
        ]);
    }
}
```

### Step 3: Add Route
Edit `routes/web.php`:

```php
use App\Http\Controllers\BlogController;

Route::get('/blog', [BlogController::class, 'index'])->name('blog');
```

### Step 4: Update React Component
Edit your React page to use the images:

```jsx
export default function Blog({ sectionImages }) {
    return (
        <div>
            <img src={sectionImages.hero} alt="Hero" />
            <img src={sectionImages.featured} alt="Featured" />
        </div>
    );
}
```

---

## To Update Existing Images

1. Open `config/section-images.php`
2. Find the section you want (e.g., `'landing'`)
3. Replace the URL with your new image
4. **Refresh your browser** - that's it!

### Example:
```php
'landing' => [
    'hero_main'  => 'https://my-new-image.jpg',  // Changed this URL
    'featured_1' => 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&h=600&fit=crop',
    'featured_2' => 'https://image.shutterstock.com/image-photo/japanese-matcha-green-tea-powder-250nw-1512660392.jpg',
],
```

---

## Key Points

✓ **All images in one place** - No scattered hardcoding  
✓ **No re-seeding needed** - Changes apply instantly  
✓ **Same pattern for all controllers** - Easy to follow  
✓ **Easy to expand** - Just follow the 4-step process above  

---

## Troubleshooting

**Images not showing?**
- Make sure you passed `sectionImages` to `Inertia::render()`
- Check that React component accepts `sectionImages` prop
- Verify the URL is correct (try it in browser)

**Still not working?**
- Clear browser cache (Ctrl+Shift+Delete)
- Check Laravel logs: `storage/logs/laravel.log`
- Make sure controller is wired to the correct route
