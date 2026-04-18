<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Just Matcha!</title>
    <style>
        body { font-family: 'DM Sans', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #0f1f0f; color: #f5f0e8; padding: 30px 20px; text-align: center; }
        .content { padding: 30px; background: #f9f9f9; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .btn { display: inline-block; padding: 12px 24px; background: #8fbc8f; color: white; text-decoration: none; border-radius: 4px; }
        .feature { margin: 20px 0; padding: 15px; background: #f5f0e8; border-radius: 8px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to Just Matcha, {{ $user->name }}!</h1>
            <p>Thank you for joining our community of matcha lovers.</p>
        </div>
        
        <div class="content">
            <h2>Getting Started</h2>
            
            <div class="feature">
                <h3>🍵 Browse Our Products</h3>
                <p>Discover our premium ceremonial grade matcha, tools, and accessories.</p>
                <a href="{{ url('/shop') }}" class="btn">Shop Now</a>
            </div>
            
            <div class="feature">
                <h3>📦 Track Your Orders</h3>
                <p>View your order history and track your shipments.</p>
                <a href="{{ url('/orders') }}" class="btn">View Orders</a>
            </div>
            
            <div class="feature">
                <h3>⭐ Leave Reviews</h3>
                <p>Share your experience with our products and help others make informed decisions.</p>
                <a href="{{ url('/shop') }}" class="btn">Browse Products</a>
            </div>
            
            <p style="margin-top: 30px; text-align: center;">
                <strong>Special Offer:</strong> Use code <em>WELCOME10</em> for 10% off your first order!
            </p>
        </div>
        
        <div class="footer">
            <p>&copy; {{ date('Y') }} Just Matcha & Co. All rights reserved.</p>
            <p>Questions? Contact us at support@justmatcha.com</p>
        </div>
    </div>
</body>
</html>
