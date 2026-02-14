import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import Building3D from './Building3D';

const HeroScene: React.FC = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: -(e.clientY / window.innerHeight) * 2 + 1,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <Canvas
            camera={{ position: [5, 3, 8], fov: 50 }}
            shadows
            className="building-canvas"
            style={{ background: 'transparent' }}
        >
            <Suspense fallback={null}>
                {/* Lighting Setup */}
                <ambientLight intensity={0.4} />
                <directionalLight
                    position={[10, 10, 5]}
                    intensity={1.2}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                    shadow-camera-far={50}
                    shadow-camera-left={-10}
                    shadow-camera-right={10}
                    shadow-camera-top={10}
                    shadow-camera-bottom={-10}
                />
                <pointLight position={[-5, 5, -5]} intensity={0.5} color="#a1b5d8" />

                {/* Environment for reflections */}
                <Environment preset="city" />

                {/* 3D Building */}
                <Building3D mousePosition={mousePosition} />

                {/* Contact Shadows for realism */}
                <ContactShadows
                    position={[0, -1, 0]}
                    opacity={0.4}
                    scale={15}
                    blur={2}
                    far={4}
                />

                {/* Optional: Allow manual rotation (disable for production) */}
                {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
            </Suspense>
        </Canvas>
    );
};

export default HeroScene;
