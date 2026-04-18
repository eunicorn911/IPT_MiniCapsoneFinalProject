<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'order_number', 'subtotal', 'shipping_fee',
        'total', 'status', 'payment_method', 'shipping_address', 'items', 'notes'
    ];

    protected $casts = [
        'shipping_address' => 'array',
        'items'            => 'array',
        'subtotal'         => 'decimal:2',
        'shipping_fee'     => 'decimal:2',
        'total'            => 'decimal:2',
    ];

    public function user() { return $this->belongsTo(User::class); }

    public static function generateOrderNumber(): string
    {
        return 'JM-' . strtoupper(uniqid());
    }
}