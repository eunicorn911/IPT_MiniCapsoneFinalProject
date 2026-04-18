<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation #{{ $order->order_number }}</title>
    <style>
        body { font-family: 'DM Sans', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #0f1f0f; color: #f5f0e8; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .order-info { background: #f5f0e8; padding: 15px; margin: 10px 0; border-radius: 8px; }
        .item { border-bottom: 1px solid #eee; padding: 10px 0; }
        .item:last-child { border-bottom: none; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .btn { display: inline-block; padding: 12px 24px; background: #8fbc8f; color: white; text-decoration: none; border-radius: 4px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Just Matcha</h1>
            <p>Order Confirmation</p>
        </div>
        
        <div class="content">
            <h2>Thank you for your order, {{ $customer->name }}!</h2>
            <p>Your order has been received and is being processed.</p>
            
            <div class="order-info">
                <h3>Order Details</h3>
                <p><strong>Order Number:</strong> #{{ $order->order_number }}</p>
                <p><strong>Date:</strong> {{ $order->created_at->format('F j, Y') }}</p>
                <p><strong>Status:</strong> {{ ucfirst($order->status) }}</p>
                <p><strong>Payment Method:</strong> {{ ucfirst(str_replace('_', ' ', $order->payment_method)) }}</p>
                
                <h4>Shipping Address</h4>
                <p>{{ $order->shipping_address['street'] }}</p>
                <p>{{ $order->shipping_address['city'] }}, {{ $order->shipping_address['province'] }} {{ $order->shipping_address['postal_code'] }}</p>
                <p>{{ $order->shipping_address['phone'] }}</p>
                
                <h4>Order Items</h4>
                @foreach($order->items as $item)
                    <div class="item">
                        <p><strong>{{ $item['name'] }}</strong></p>
                        <p>Quantity: {{ $item['quantity'] }} | Price: ₱{{ number_format($item['price'], 2) }}</p>
                        <p>Subtotal: ₱{{ number_format($item['subtotal'], 2) }}</p>
                    </div>
                @endforeach
                
                <h3>Order Summary</h3>
                <p><strong>Subtotal:</strong> ₱{{ number_format($order->subtotal, 2) }}</p>
                <p><strong>Shipping Fee:</strong> ₱{{ number_format($order->shipping_fee, 2) }}</p>
                <p><strong>Total:</strong> ₱{{ number_format($order->total, 2) }}</p>
            </div>
            
            <p style="text-align: center; margin-top: 30px;">
                <a href="{{ url('/orders/' . $order->id) }}" class="btn">View Order Details</a>
            </p>
        </div>
        
        <div class="footer">
            <p>&copy; {{ date('Y') }} Just Matcha & Co. All rights reserved.</p>
            <p>Questions? Contact us at support@justmatcha.com</p>
        </div>
    </div>
</body>
</html>
