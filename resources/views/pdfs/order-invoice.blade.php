<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Order Invoice #{{ $order->order_number }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; line-height: 1.4; color: #333; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #8fbc8f; margin: 0; }
        .company-info { margin-bottom: 20px; }
        .invoice-details { margin-bottom: 20px; }
        .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .table th { background-color: #f5f5f5; font-weight: bold; }
        .totals { text-align: right; margin-top: 20px; }
        .footer { margin-top: 40px; text-align: center; color: #666; font-size: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>INVOICE</h1>
        <div class="company-info">
            <strong>Just Matcha & Co.</strong><br>
            123 Matcha Street<br>
            Manila, Philippines 1000<br>
            support@justmatcha.com
        </div>
    </div>
    
    <div class="invoice-details">
        <p><strong>Invoice Number:</strong> #{{ $order->order_number }}</p>
        <p><strong>Date:</strong> {{ $order->created_at->format('F j, Y') }}</p>
        <p><strong>Status:</strong> {{ ucfirst($order->status) }}</p>
    </div>
    
    <h3>Bill To:</h3>
    <div class="company-info">
        <strong>{{ $customer->name }}</strong><br>
        {{ $order->shipping_address['street'] }}<br>
        {{ $order->shipping_address['city'] }}, {{ $order->shipping_address['province'] }} {{ $order->shipping_address['postal_code'] }}<br>
        {{ $order->shipping_address['phone'] }}<br>
        {{ $customer->email }}
    </div>
    
    <h3>Order Items:</h3>
    <table class="table">
        <thead>
            <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order->items as $item)
                <tr>
                    <td>{{ $item['name'] }}</td>
                    <td>{{ $item['quantity'] }}</td>
                    <td>₱{{ number_format($item['price'], 2) }}</td>
                    <td>₱{{ number_format($item['subtotal'], 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
    
    <div class="totals">
        <p><strong>Subtotal:</strong> ₱{{ number_format($order->subtotal, 2) }}</p>
        <p><strong>Shipping Fee:</strong> ₱{{ number_format($order->shipping_fee, 2) }}</p>
        <p><strong style="font-size: 16px;">Total:</strong> ₱{{ number_format($order->total, 2) }}</p>
    </div>
    
    <div class="footer">
        <p>Thank you for your business!</p>
        <p>This invoice was automatically generated on {{ date('F j, Y') }}</p>
    </div>
</body>
</html>
