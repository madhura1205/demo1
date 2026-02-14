import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/helpers';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
    children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'primary', className, children, ...props }, ref) => {
        const baseStyles = 'px-6 py-3 rounded-full font-medium transition-all duration-300 ease-premium interactive';

        const variantStyles = {
            primary: 'bg-neutralDark text-white hover:scale-105 hover:bg-opacity-90 shadow-premium',
            secondary: 'border-2 border-neutralDark text-neutralDark hover:bg-neutralDark hover:text-white',
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variantStyles[variant], className)}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
