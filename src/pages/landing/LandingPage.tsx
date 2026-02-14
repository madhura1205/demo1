import React from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/Hero/HeroSection";
import FeaturesSection from "@/components/Features/FeaturesSection";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* CTA Section (Connect to Map Discovery Page) */}
      <section className="py-20 flex justify-center items-center">
        <button
          onClick={() => navigate("/discover")}
          className="px-8 py-4 bg-primaryGreen text-neutralDark font-medium rounded-full shadow-premium-lg interactive hover:scale-105"
        >
          Explore Hostels
        </button>
      </section>

      {/* Features */}
      <FeaturesSection />

    </div>
  );
};

export default LandingPage;
