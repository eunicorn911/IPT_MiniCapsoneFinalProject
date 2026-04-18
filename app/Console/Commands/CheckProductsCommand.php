<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:check-products-command')]
#[Description('Command description')]
class CheckProductsCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Checking products in database...');
        
        $products = \App\Models\Product::latest()->take(5)->get(['id', 'name', 'is_available', 'created_at']);
        
        $this->info('Total products: ' . \App\Models\Product::count());
        $this->info('Recent products:');
        
        foreach ($products as $product) {
            $this->line("ID: {$product->id}, Name: {$product->name}, Available: {$product->is_available}, Created: {$product->created_at}");
        }
        
        return 0;
    }
}
