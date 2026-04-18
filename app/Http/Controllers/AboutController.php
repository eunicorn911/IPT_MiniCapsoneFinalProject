<?php
namespace App\Http\Controllers;

use Inertia\Inertia;

class AboutController extends Controller
{
    public function index()
    {
        $allImages = \Illuminate\Support\Facades\Cache::get('section_images');
        $sectionImages = $allImages['about'] ?? config('section-images.about');
        $whyMatchaImages = $allImages['why_matcha'] ?? config('section-images.why_matcha');

        return Inertia::render('About/Index', [
            'sectionImages' => $sectionImages,
            'whyMatchaImages' => $whyMatchaImages,
        ]);
    }
}
