<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Queue\SerializesModels;

class ProductNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $product;

    public function __construct($data)
    {
        $this->product = $data['product'];
    }

    public function envelope()
    {
        return new Envelope(
            subject: 'New Product: ' . $this->product->name,
            to: [new Address('admin@justmatcha.com')],
        );
    }

    public function content()
    {
        return new Content(
            view: 'emails.product-notification',
            with: [
                'product' => $this->product,
            ],
        );
    }
}
