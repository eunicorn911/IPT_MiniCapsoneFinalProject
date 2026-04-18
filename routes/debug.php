<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Cache;

Route::get('/debug/cache', function () {
    $cached = Cache::get('section_images');
    return response()->json([
        'cached_data' => $cached,
        'cached_shop' => $cached['shop_category'] ?? null,
        'cache_keys' => array_keys($cached ?? []),
    ]);
});
