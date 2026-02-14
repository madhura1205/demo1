import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import MapScene from './MapScene';

interface MapCanvasProps {
    className?: string; // Allow passing className for positioning
}

const MapCanvas: React.FC<MapCanvasProps> = ({ className }) => {
    return (
        <div className={className || "w-full h-full bg-[#e5f0d0]"}> {/* Secondary background */}
            <Suspense fallback={<div className="flex items-center justify-center h-full text-[#728291]">Loading Map...</div>}>
                <Canvas
                    camera={{ position: [8, 8, 8], fov: 45 }} // Isometric-ish view
                    shadows
                    gl={{
                        antialias: true,
                        toneMapping: THREE.ACESFilmicToneMapping,
                        toneMappingExposure: 1.2,
                    }}
                    style={{ width: '100%', height: '100%' }}
                >
                    <color attach="background" args={['#e5f0d0']} /> {/* Match container */}
                    <MapScene />
                </Canvas>
            </Suspense>
        </div>
    );
};

export default MapCanvas;
