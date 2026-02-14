import React, { useEffect } from 'react';
import HeroContent from '@/components/Hero/HeroContent';
import BuildingVisual from '@/components/Hero/BuildingVisual';
import {
    createConstructionTimeline,
    createScrollZoomAnimation,
    cleanupScrollTriggers,
    prefersReducedMotion,
} from '@/animations/heroAnimations';

const HeroSection: React.FC = () => {
    useEffect(() => {
        // Skip animations if user prefers reduced motion
        if (prefersReducedMotion()) {
            return;
        }

        // Phase 1: Construction animation on load
        const constructionTL = createConstructionTimeline();

        // Phase 2: Scroll zoom animation
        // Wait for construction to complete before enabling scroll
        constructionTL.eventCallback('onComplete', () => {
            createScrollZoomAnimation();
        });

        // Cleanup on unmount
        return () => {
            constructionTL.kill();
            cleanupScrollTriggers();
        };
    }, []);

    return (
        <section className="hero-section relative min-h-[250vh] bg-warmBg overflow-hidden">
            {/* Hero Container - First viewport */}
            <div className="sticky top-0 h-screen flex items-center justify-center">
                <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto">

                    {/* Left: Hero Content */}
                    <div className="hero-content w-full md:w-1/2 z-20 mb-8 md:mb-0">
                        <HeroContent />
                    </div>

                    {/* Right: Building Visual */}
                    <div className="w-full md:w-1/2 flex items-center justify-center md:justify-end">
                        <BuildingVisual />
                    </div>
                </div>
            </div>

            {/* Spacer for scroll */}
            <div className="h-screen" />
        </section>
    );
};

export default HeroSection;
