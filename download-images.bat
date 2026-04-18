@echo off
REM Download images from Unsplash to local directories

setlocal enabledelayedexpansion

set "IMAGEDIR=public\images"

REM Landing page images
mkdir %IMAGEDIR%\landing 2>nul
curl -L "https://images.unsplash.com/photo-1581514081826-ec4f24b31a78?w=800&h=600&fit=crop" -o "%IMAGEDIR%\landing\matcha-hero.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&h=600&fit=crop" -o "%IMAGEDIR%\landing\matcha-bowl.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1616093575695-4bf4a1c83fcc?w=800&h=600&fit=crop" -o "%IMAGEDIR%\landing\matcha-ceremony.jpg" >nul 2>&1

REM Product images
mkdir %IMAGEDIR%\products 2>nul
curl -L "https://images.unsplash.com/photo-1589985643453-e00ed0cecd73?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\ceremonial-gold-tin.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1577720643272-265d51c77f5d?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\everyday-classic-tin.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1597318833727-b28cd84e2a0d?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\latte-blend-tin.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1610884654091-1e2097ad8e08?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\starter-light-tin.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1572365992253-3cb3e56dd362?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\refill-pouch-ceremonial.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\refill-pouch-classic.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1585399172050-f8b34c42e926?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\bamboo-whisk-classic.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\bamboo-whisk-premium.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\matcha-ceramic-bowl.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\starter-gift-set.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1586985289688-cacf65ca37d1?w=400&h=400&fit=crop" -o "%IMAGEDIR%\products\premium-ritual-set.jpg" >nul 2>&1

REM Gallery/About images
mkdir %IMAGEDIR%\gallery 2>nul
curl -L "https://images.unsplash.com/photo-1599599810694-e35a0fb59b91?w=600&h=600&fit=crop" -o "%IMAGEDIR%\gallery\about-matcha-1.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1602143407151-7d406dc1cc87?w=600&h=600&fit=crop" -o "%IMAGEDIR%\gallery\about-matcha-2.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1615485290382-efd5ff5b3a1d?w=600&h=600&fit=crop" -o "%IMAGEDIR%\gallery\matcha-health-benefits.jpg" >nul 2>&1

REM Why Matcha banners
mkdir %IMAGEDIR%\banners 2>nul
curl -L "https://images.unsplash.com/photo-1609603808033-192cf58ad718?w=1200&h=400&fit=crop" -o "%IMAGEDIR%\banners\why-matcha-energy.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=400&fit=crop" -o "%IMAGEDIR%\banners\why-matcha-health.jpg" >nul 2>&1
curl -L "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=400&fit=crop" -o "%IMAGEDIR%\banners\why-matcha-focus.jpg" >nul 2>&1

echo Download complete!
