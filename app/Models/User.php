<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasRoles;

    protected $fillable = ['name', 'email', 'password', 'is_admin', 'phone'];
    protected $hidden   = ['password', 'remember_token'];
    protected $casts    = ['email_verified_at' => 'datetime', 'password' => 'hashed', 'is_admin' => 'boolean'];

    public function orders() { return $this->hasMany(Order::class); }
    public function cart()   { return $this->hasOne(Cart::class); }
    
    public function getIsAdminAttribute()
    {
        return $this->attributes['is_admin'] ?? false;
    }
}