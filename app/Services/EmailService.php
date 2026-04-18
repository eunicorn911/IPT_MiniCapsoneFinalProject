<?php

namespace App\Services;

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mime\Email;

class EmailService
{
    public static function sendOrderConfirmation($order)
    {
        try {
            $data = [
                'order' => $order,
                'customer' => $order->user,
                'items' => $order->items ?? [],
            ];

            Mail::to($order->user->email)
                ->send(new \App\Mail\OrderConfirmation($data));

            Log::info('Order confirmation email sent to: ' . $order->user->email);
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send order confirmation: ' . $e->getMessage());
            return false;
        }
    }

    public static function sendOrderStatusUpdate($order)
    {
        try {
            $data = [
                'order' => $order,
                'customer' => $order->user,
            ];

            Mail::to($order->user->email)
                ->send(new \App\Mail\OrderStatusUpdate($data));

            Log::info('Order status update email sent to: ' . $order->user->email);
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send order status update: ' . $e->getMessage());
            return false;
        }
    }

    public static function sendWelcomeEmail($user)
    {
        try {
            Mail::to($user->email)
                ->send(new \App\Mail\WelcomeEmail($user));

            Log::info('Welcome email sent to: ' . $user->email);
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send welcome email: ' . $e->getMessage());
            return false;
        }
    }

    public static function sendPasswordReset($user, $token)
    {
        try {
            $data = [
                'user' => $user,
                'token' => $token,
            ];

            Mail::to($user->email)
                ->send(new \App\Mail\PasswordReset($data));

            Log::info('Password reset email sent to: ' . $user->email);
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send password reset: ' . $e->getMessage());
            return false;
        }
    }

    public static function sendProductNotification($product, $subscribers = [])
    {
        try {
            $data = [
                'product' => $product,
            ];

            foreach ($subscribers as $subscriber) {
                Mail::to($subscriber->email)
                    ->send(new \App\Mail\ProductNotification($data));
            }

            Log::info('Product notification sent to ' . count($subscribers) . ' subscribers');
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send product notification: ' . $e->getMessage());
            return false;
        }
    }

    public static function sendBulkEmail($emails, $subject, $content, $data = [])
    {
        try {
            $emailData = array_merge($data, [
                'subject' => $subject,
                'content' => $content,
            ]);

            foreach ($emails as $email) {
                Mail::to($email)
                    ->send(new \App\Mail\BulkEmail($emailData));
            }

            Log::info('Bulk email sent to ' . count($emails) . ' recipients');
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send bulk email: ' . $e->getMessage());
            return false;
        }
    }

    public static function testEmailConfiguration()
    {
        try {
            $transport = Transport::fromDsn(config('mail.mailers.smtp.dsn'));
            $mailer = new Mailer($transport);
            
            $email = (new Email())
                ->from(config('mail.from.address'))
                ->to('test@example.com')
                ->subject('Email Configuration Test')
                ->text('This is a test email to verify email configuration.');

            $mailer->send($email);
            
            Log::info('Email configuration test successful');
            return true;
        } catch (\Exception $e) {
            Log::error('Email configuration test failed: ' . $e->getMessage());
            return false;
        }
    }
}
