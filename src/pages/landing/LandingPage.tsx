import React from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/Hero/HeroSection';
import FeaturesSection from '@/components/Features/FeaturesSection';

const LandingPage: React.FC = () => {
    return (
        <div className="relative">
            <Navbar />
            <HeroSection />
            <FeaturesSection />
        </div>
    );
};

export default LandingPage;
