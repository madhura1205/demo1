import React from 'react';
import Button from '@/components/ui/Button';

const HeroContent: React.FC = () => {
    return (
        <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
            {/* Hero Title with character split for animation */}
            <h1 className="hero-title font-playfair font-bold text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-6">
                <span className="block">Find Safe Housing.</span>
                <span className="block text-gradient">Built for Students.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-lg md:text-xl text-neutralDark/80 max-w-xl mb-10 leading-relaxed">
                Discover verified stays, safe communities, and compatible roommates.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta flex flex-col sm:flex-row gap-4">
                <Button
                    variant="primary"
                    className="text-base"
                    onClick={() => window.location.href = '/discover'}
                >
                    Explore Housing
                </Button>
                <Button variant="secondary" className="text-base">
                    Find Roommate
                </Button>
            </div>
        </div>
    );
};

export default HeroContent;
