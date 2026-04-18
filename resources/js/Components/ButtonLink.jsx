import { Link } from '@inertiajs/react';

export default function ButtonLink({ 
    href, 
    variant = 'primary', 
    size = 'md',
    className = '',
    children,
    ...props 
}) {
    const baseStyle = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 ease-in-out whitespace-nowrap';
    
    const sizeClasses = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-2.5 text-sm',
        lg: 'px-8 py-3.5 text-sm',
    };

    const variantClasses = {
        primary: 'bg-green-700 hover:bg-green-600 active:bg-green-800 text-white border border-transparent shadow-sm hover:shadow-md',
        secondary: 'bg-transparent border border-green-700 text-green-700 hover:bg-green-50 active:bg-green-100',
        ghost: 'bg-transparent text-green-700 hover:text-green-600 active:text-green-800',
        danger: 'bg-red-600 hover:bg-red-700 text-white border border-transparent',
    };

    return (
        <Link
            href={href}
            className={`${baseStyle} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </Link>
    );
}
