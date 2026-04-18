<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Queue\SerializesModels;

class PasswordReset extends Mailable
{
    use Queueable, SerializesModels;

    public $user;
    public $token;

    public function __construct($data)
    {
        $this->user = $data['user'];
        $this->token = $data['token'];
    }

    public function envelope()
    {
        return new Envelope(
            subject: 'Password Reset Request',
            to: [new Address($this->user->email)],
        );
    }

    public function content()
    {
        return new Content(
            view: 'emails.password-reset',
            with: [
                'user' => $this->user,
                'token' => $this->token,
            ],
        );
    }
}
