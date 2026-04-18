<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolePermissionSeeder extends Seeder
{
    public function run()
    {
        // Create permissions
        $permissions = [
            'manage users',
            'manage products',
            'manage orders',
            'manage categories',
            'view reports',
            'manage settings',
            'view dashboard',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Create roles
        $roles = [
            'super-admin' => [
                'manage users',
                'manage products',
                'manage orders',
                'manage categories',
                'view reports',
                'manage settings',
                'view dashboard',
            ],
            'admin' => [
                'manage products',
                'manage orders',
                'manage categories',
                'view dashboard',
            ],
            'manager' => [
                'manage orders',
                'view dashboard',
            ],
            'customer' => [
                'view dashboard',
            ],
        ];

        foreach ($roles as $roleName => $rolePermissions) {
            $role = Role::firstOrCreate(['name' => $roleName]);
            $role->givePermissionTo($rolePermissions);
        }
    }
}
