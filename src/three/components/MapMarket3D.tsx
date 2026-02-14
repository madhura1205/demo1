import React, { useState } from 'react';
import { Float } from '@react-three/drei';

interface MapMarker3DProps {
    position: [number, number, number];
}

const MapMarker3D: React.FC<MapMarker3DProps> = ({ position }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <Float
            speed={2}
            rotationIntensity={0}
            floatIntensity={0.5}
            floatingRange={[0, 0.3]}
        >
            <mesh
                position={[position[0], position[1] + 4, position[2]]}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                scale={hovered ? 1.2 : 1}
            >
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial
                    color="#ff6b6b"
                    emissive="#ff6b6b"
                    emissiveIntensity={0.5}
                    roughness={0.3}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    );
};

export default React.memo(MapMarker3D);
