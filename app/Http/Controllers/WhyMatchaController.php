<?php
namespace App\Http\Controllers;

use Inertia\Inertia;

class WhyMatchaController extends Controller
{
    public function index()
    {
        $allImages = \Illuminate\Support\Facades\Cache::get('section_images');
        $sectionImages = $allImages['why_matcha'] ?? config('section-images.why_matcha');

        return Inertia::render('WhyMatcha/Index', [
            'sectionImages' => $sectionImages,
        ]);
    }
}
