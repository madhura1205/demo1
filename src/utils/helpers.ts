import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function isMobile(): boolean {
    return window.innerWidth < 768;
}

export function getResponsiveFOV(): number {
    return window.innerWidth < 768 ? 75 : 50;
}
