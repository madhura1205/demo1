import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FeatureCard from '@/components/ui/Card';
import MapCard from '@/features/listings/components/MapCard';
import RoommateCard from '@/features/roommate/components/RoommateCard';
import SafetyCard from '@/features/safety/components/SafetyCard';
import Container from '@/components/ui/Container';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const cards = sectionRef.current?.querySelectorAll('.feature-card');
        if (!cards) return;

        gsap.fromTo(
            cards,
            {
                y: 80,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    end: 'top 20%',
                    toggleActions: 'play none none reverse',
                },
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => {
                if (trigger.vars.trigger === sectionRef.current) {
                    trigger.kill();
                }
            });
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="discover"
            className="relative py-24 bg-warmBg overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primaryGreen/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accentBlue/5 rounded-full blur-3xl -z-10" />

            <Container>
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-playfair font-bold text-neutralDark mb-4">
                        Everything You Need
                    </h2>
                    <p className="text-xl text-neutralDark/70 max-w-2xl mx-auto">
                        Discover verified housing, find compatible roommates, and ensure your safety
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-12 gap-6">
                    {/* Map Card - Large */}
                    <FeatureCard size="large" className="min-h-[500px]">
                        <MapCard />
                    </FeatureCard>

                    {/* Safety Card - Small */}
                    <FeatureCard size="small" className="min-h-[500px]">
                        <SafetyCard />
                    </FeatureCard>

                    {/* Roommate Card - Medium (Full width on mobile) */}
                    <FeatureCard size="medium" className="md:col-start-4 min-h-[550px]">
                        <RoommateCard />
                    </FeatureCard>
                </div>
            </Container>
        </section>
    );
};

export default FeaturesSection;
