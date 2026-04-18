<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'description', 'short_description',
        'price', 'stock', 'image', 'gallery', 'category', 'is_available'
    ];

    protected $casts = [
        'gallery'      => 'array',
        'is_available' => 'boolean',
        'price'        => 'decimal:2',
    ];

    public function getImageUrlAttribute(): string
    {
        if (!$this->image) {
            return asset('images/placeholder.png');
        }
        
        // If image is already a full URL (starts with http), return as-is
        if (str_starts_with($this->image, 'http://') || str_starts_with($this->image, 'https://')) {
            return $this->image;
        }
        
        // Check if image path already includes 'products/' prefix
        if (str_starts_with($this->image, 'products/')) {
            return asset('storage/' . $this->image);
        }
        
        // Otherwise, treat as local file path in products directory
        return asset('storage/products/' . $this->image);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class)->approved();
    }

    public function averageRating()
    {
        return $this->reviews()->avg('rating') ?: 0;
    }

    public function reviewCount()
    {
        return $this->reviews()->count();
    }

    public function isLowStock(): bool { return $this->stock > 0 && $this->stock <= 5; }
    public function isOutOfStock(): bool { return $this->stock === 0; }

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($product) {
            if (empty($product->slug)) {
                $product->slug = \Str::slug($product->name) . '-' . uniqid();
            }
        });
    }
}   