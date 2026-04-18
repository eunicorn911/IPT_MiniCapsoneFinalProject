<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Queue\SerializesModels;

class OrderStatusUpdate extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $customer;

    public function __construct($data)
    {
        $this->order = $data['order'];
        $this->customer = $data['customer'];
    }

    public function envelope()
    {
        return new Envelope(
            subject: 'Order Status Update #' . $this->order->order_number,
            to: [new Address($this->customer->email)],
        );
    }

    public function content()
    {
        return new Content(
            view: 'emails.order-status-update',
            with: [
                'order' => $this->order,
                'customer' => $this->customer,
            ],
        );
    }
}
