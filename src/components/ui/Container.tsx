import React from 'react';
import { cn } from '@/utils/helpers';

interface ContainerProps {
    children: React.ReactNode;
    className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
    return (
        <div className={cn('max-w-[1200px] mx-auto px-6 md:px-8', className)}>
            {children}
        </div>
    );
};

export default Container;
