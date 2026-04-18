<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    protected $fillable = ['user_id', 'session_id', 'items'];
    protected $casts    = ['items' => 'array'];

    public function user() { return $this->belongsTo(User::class); }

    public function getItemsWithProductsAttribute(): array
    {
        $items = $this->items ?? [];
        $result = [];
        foreach ($items as $item) {
            $product = Product::find($item['product_id']);
            if ($product) {
                $result[] = [
                    'product_id' => $product->id,
                    'name'       => $product->name,
                    'slug'       => $product->slug,
                    'price'      => (float) $product->price,
                    'image'      => $product->image_url,
                    'quantity'   => $item['quantity'],
                    'stock'      => $product->stock,
                    'subtotal'   => (float) $product->price * $item['quantity'],
                ];
            }
        }
        return $result;
    }
}