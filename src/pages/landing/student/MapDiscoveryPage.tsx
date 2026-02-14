import React, { useEffect } from 'react';
import MapCanvas from '@/three/scenes/MapCanvas';
import ListingPanel from '@/features/listings/components/ListingPanel';
import { useWingActions } from '@/store/useSelectedWingStore';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MapDiscoveryPage: React.FC = () => {
    const navigate = useNavigate();
    const { selectWing } = useWingActions();

    // Clear selection on mount/unmount
    useEffect(() => {
        selectWing(null);
        return () => selectWing(null);
    }, [selectWing]);

    return (
        <div className="relative w-screen h-screen bg-[#fffcf7] overflow-hidden flex items-center justify-center p-4 md:p-8">

            {/* Back Navigation */}
            <div className="absolute top-6 left-6 z-50">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-sm hover:shadow-md transition-all text-neutral-600 hover:text-neutral-900 font-medium text-sm border border-white/50"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </button>
            </div>

            {/* Main Content Area - A "Product Box" feel */}
            <div className="relative w-full h-full max-h-[90vh] max-w-[1600px] bg-[#e5f0d0] rounded-[24px] shadow-2xl overflow-hidden border border-[#dcebc0]">

                {/* 3D Map */}
                <div className="absolute inset-0 w-full h-full">
                    <MapCanvas />
                </div>

                {/* UI Overlay Layer (Pointer events none by default, auto for children) */}
                <div className="absolute inset-0 pointer-events-none p-6 md:p-10 flex items-start justify-start z-10">
                    {/* Listing Panel (Left Side) */}
                    <div className="h-full flex items-center">
                        <ListingPanel />
                    </div>
                </div>

                {/* Corner Branding / Info */}
                <div className="absolute bottom-6 right-8 z-10 pointer-events-none">
                    <h1 className="text-4xl md:text-6xl font-playfair font-bold text-[#2c2c2c] opacity-10 leading-none text-right">
                        CAMPUS<br />MAP
                    </h1>
                </div>

                <div className="absolute top-6 right-8 z-10 pointer-events-none text-right">
                    <p className="text-sm font-medium text-neutral-500 uppercase tracking-widest">Interactive Discovery</p>
                </div>
            </div>
        </div>
    );
};

export default MapDiscoveryPage;
