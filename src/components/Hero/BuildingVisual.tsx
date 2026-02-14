import React from 'react';
import HeroScene from '@/three/HeroScene';

const BuildingVisual: React.FC = () => {
    return (
        <div className="building-container relative w-full h-full flex items-center justify-center">
            <div className="building w-full h-[600px] md:h-[700px]">
                <HeroScene />
            </div>
        </div>
    );
};

export default BuildingVisual;
