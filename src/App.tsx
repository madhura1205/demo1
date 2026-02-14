import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "@/pages/landing/LandingPage";
import MapDiscoveryPage from "@/pages/landing/student/MapDiscoveryPage";

import LoginPage from "@/pages/auth/LoginPage";
import SignupPage from "@/pages/auth/SignupPage";

import CustomCursor from "@/components/ui/CustomCursor";

const App: React.FC = () => {
  return (
    <Router>
      <CustomCursor />

      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Map Discovery Page */}
        <Route path="/discover" element={<MapDiscoveryPage />} />

        {/* Auth Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </Router>
  );
};

export default App;
