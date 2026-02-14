import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import { Bench, Tree } from './PropLibrary';
import type { Mesh } from 'three';

const WaterEdge: React.FC = () => {
    const waterRef = useRef<Mesh>(null);

    // Subtle water animation
    useFrame((state) => {
        if (waterRef.current) {
            waterRef.current.position.y = -0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
        }
    });

    return (
        <group position={[5, 0, 8]}>
            {/* Water surface */}
            <Plane
                ref={waterRef}
                args={[6, 4]}
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.3, 0]}
                receiveShadow
            >
                <meshStandardMaterial
                    color="#6ba3c4"
                    roughness={0.1}
                    metalness={0.8}
                    transparent
                    opacity={0.7}
                />
            </Plane>

            {/* Relaxation area props */}
            <Bench position={[-2, 0, -2.5]} />
            <Bench position={[1.5, 0, -2.3]} />

            {/* Trees near water */}
            <Tree position={[-3, 0, -1]} scale={1.1} />
            <Tree position={[2.5, 0, -1.5]} scale={0.95} />

            {/* Small platform/deck */}
            <mesh position={[0, -0.15, -2]} receiveShadow>
                <boxGeometry args={[5, 0.3, 2]} />
                <meshStandardMaterial color="#c4a88f" roughness={0.7} />
            </mesh>
        </group>
    );
};

export default React.memo(WaterEdge);
