import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '@/pages/landing/LandingPage';
import CustomCursor from '@/components/ui/CustomCursor';

const App: React.FC = () => {
    return (
        <Router>
            <CustomCursor />
            <Routes>
                <Route path="/" element={<LandingPage />} />
            </Routes>
        </Router>
    );
};

export default App;
