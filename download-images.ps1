# PowerShell script to download images from Unsplash
$baseUrl = "https://images.unsplash.com"
$imageDir = "C:\Users\User\just-matcha\public\images"

# Landing page images
$landing = @(
    @{
        url = "https://images.unsplash.com/photo-1581514081826-ec4f24b31a78?w=800&h=600&fit=crop"
        name = "matcha-hero.jpg"
        dir = "landing"
    },
    @{
        url = "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&h=600&fit=crop"
        name = "matcha-bowl.jpg"
        dir = "landing"
    },
    @{
        url = "https://images.unsplash.com/photo-1616093575695-4bf4a1c83fcc?w=800&h=600&fit=crop"
        name = "matcha-ceremony.jpg"
        dir = "landing"
    }
)

# Shop/Products category images
$products = @(
    @{
        url = "https://images.unsplash.com/photo-1610884654091-1e2097ad8e08?w=400&h=400&fit=crop"
        name = "ceremonial-matcha.jpg"
        dir = "products"
    },
    @{
        url = "https://images.unsplash.com/photo-1577720643272-265d51c77f5d?w=400&h=400&fit=crop"
        name = "matcha-powder-tin.jpg"
        dir = "products"
    },
    @{
        url = "https://images.unsplash.com/photo-1616093575695-4bf4a1c83fcc?w=400&h=400&fit=crop"
        name = "matcha-whisk.jpg"
        dir = "products"
    }
)

# Gallery/About images
$gallery = @(
    @{
        url = "https://images.unsplash.com/photo-1599599810694-e35a0fb59b91?w=600&h=600&fit=crop"
        name = "about-matcha-1.jpg"
        dir = "gallery"
    },
    @{
        url = "https://images.unsplash.com/photo-1602143407151-7d406dc1cc87?w=600&h=600&fit=crop"
        name = "about-matcha-2.jpg"
        dir = "gallery"
    },
    @{
        url = "https://images.unsplash.com/photo-1615485290382-efd5ff5b3a1d?w=600&h=600&fit=crop"
        name = "matcha-health-benefits.jpg"
        dir = "gallery"
    }
)

# Why Matcha images (banners)
$banners = @(
    @{
        url = "https://images.unsplash.com/photo-1554982147-08cb1d11af71?w=1200&h=400&fit=crop"
        name = "why-matcha-energy.jpg"
        dir = "banners"
    },
    @{
        url = "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=400&fit=crop"
        name = "why-matcha-health.jpg"
        dir = "banners"
    },
    @{
        url = "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=400&fit=crop"
        name = "why-matcha-focus.jpg"
        dir = "banners"
    }
)

# Combine all images
$allImages = $landing + $products + $gallery + $banners

# Download images
foreach ($image in $allImages) {
    $outputPath = Join-Path -Path $imageDir -ChildPath $image.dir -AdditionalChildPath $image.name
    $outputDir = Split-Path -Path $outputPath
    
    # Create directory if it doesn't exist
    if (-not (Test-Path $outputDir)) {
        New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
    }
    
    Write-Host "Downloading: $($image.name) to $($image.dir)/"
    try {
        Invoke-WebRequest -Uri $image.url -OutFile $outputPath -UseBasicParsing
        Write-Host "Downloaded: $($image.name)"
    }
    catch {
        Write-Host "Failed to download: $($image.name) - $_"
    }
}

Write-Host "Image download complete!"
