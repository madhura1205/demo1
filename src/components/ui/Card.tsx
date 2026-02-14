import React from 'react';
import { cn } from '@/utils/helpers';

interface FeatureCardProps {
    children: React.ReactNode;
    className?: string;
    size?: 'small' | 'medium' | 'large';
}

const FeatureCard: React.FC<FeatureCardProps> = ({
    children,
    className,
    size = 'medium'
}) => {
    const sizeClasses = {
        small: 'col-span-12 md:col-span-4',
        medium: 'col-span-12 md:col-span-6',
        large: 'col-span-12 md:col-span-8',
    };

    return (
        <div
            className={cn(
                'feature-card bg-white rounded-3xl p-8 shadow-premium hover:shadow-premium-lg',
                'transition-all duration-500 ease-premium hover:-translate-y-2',
                'border border-gray-100',
                sizeClasses[size],
                className
            )}
        >
            {children}
        </div>
    );
};

export default FeatureCard;
