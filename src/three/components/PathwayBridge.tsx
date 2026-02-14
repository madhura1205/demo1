import React from 'react';
import { Box, Cylinder } from '@react-three/drei';

const PathwayBridge: React.FC = () => {
    return (
        <group position={[0, 0.6, 5]}>
            {/* Bridge deck */}
            <Box args={[8, 0.15, 1.5]} position={[0, 0, 0]} castShadow receiveShadow>
                <meshStandardMaterial color="#9c8f7f" roughness={0.7} />
            </Box>

            {/* Railings */}
            {[-0.7, 0.7].map((zPos, idx) => (
                <group key={idx} position={[0, 0.4, zPos]}>
                    {/* Railing posts */}
                    {[-3.5, -1.5, 0, 1.5, 3.5].map((xPos, i) => (
                        <Cylinder
                            key={i}
                            args={[0.05, 0.05, 0.8, 8]}
                            position={[xPos, 0, 0]}
                            castShadow
                        >
                            <meshStandardMaterial color="#654321" />
                        </Cylinder>
                    ))}
                    {/* Top rail */}
                    <Box args={[8, 0.08, 0.08]} position={[0, 0.4, 0]} castShadow>
                        <meshStandardMaterial color="#654321" />
                    </Box>
                </group>
            ))}

            {/* Support pillars underneath */}
            <Cylinder args={[0.2, 0.25, 1.2, 8]} position={[-3, -0.6, 0]} castShadow>
                <meshStandardMaterial color="#8b7355" roughness={0.8} />
            </Cylinder>
            <Cylinder args={[0.2, 0.25, 1.2, 8]} position={[3, -0.6, 0]} castShadow>
                <meshStandardMaterial color="#8b7355" roughness={0.8} />
            </Cylinder>
        </group>
    );
};

export default React.memo(PathwayBridge);
