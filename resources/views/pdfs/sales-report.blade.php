<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Sales Report {{ $start_date }} - {{ $end_date }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; line-height: 1.4; color: #333; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #8fbc8f; margin: 0; }
        .summary { display: flex; justify-content: space-between; margin-bottom: 20px; }
        .summary-box { background: #f5f5f5; padding: 15px; border-radius: 8px; flex: 1; }
        .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .table th { background-color: #f5f5f5; font-weight: bold; }
        .table tr:nth-child(even) { background-color: #f9f9f9; }
        .footer { text-align: center; margin-top: 40px; color: #666; font-size: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Sales Report</h1>
        <p>Period: {{ $start_date }} to {{ $end_date }}</p>
    </div>
    
    <div class="summary">
        <div class="summary-box">
            <h3>Total Orders</h3>
            <p style="font-size: 24px; color: #8fbc8f;">{{ $total_orders }}</p>
        </div>
        <div class="summary-box">
            <h3>Total Sales</h3>
            <p style="font-size: 24px; color: #8fbc8f;">₱{{ number_format($total_sales, 2) }}</p>
        </div>
    </div>
    
    <h2>Order Details</h2>
    <table class="table">
        <thead>
            <tr>
                <th>Order #</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach($orders as $order)
                <tr>
                    <td>#{{ $order->order_number }}</td>
                    <td>{{ $order->created_at->format('M j, Y') }}</td>
                    <td>{{ $order->user->name }}</td>
                    <td>{{ ucfirst($order->status) }}</td>
                    <td>₱{{ number_format($order->total, 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
    
    <div class="footer">
        <p>Report generated on {{ $generated_at->format('F j, Y \g:i A') }}</p>
        <p>&copy; {{ date('Y') }} Just Matcha & Co. All rights reserved.</p>
    </div>
</body>
</html>
