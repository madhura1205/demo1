import React from 'react';
import { Box } from '@react-three/drei';

const HousingCluster: React.FC = () => {
    // Main housing cluster at upper elevation
    const buildings = [
        { position: [0, 1.5, -2] as [number, number, number], height: 3, color: '#7cb342' },
        { position: [-2, 1.2, -1.5] as [number, number, number], height: 2.5, color: '#8bc34a' },
        { position: [1.8, 1.3, -2.5] as [number, number, number], height: 2.8, color: '#7cb342' },
        { position: [-1, 1.4, -3.5] as [number, number, number], height: 3.2, color: '#689f38' },
        { position: [2.5, 1.1, -1] as [number, number, number], height: 2.3, color: '#8bc34a' },
    ];

    return (
        <group>
            {buildings.map((building, index) => (
                <Box
                    key={index}
                    args={[1.5, building.height, 1.5]}
                    position={[
                        building.position[0],
                        building.position[1] + building.height / 2,
                        building.position[2],
                    ]}
                    castShadow
                    receiveShadow
                >
                    <meshStandardMaterial
                        color={building.color}
                        roughness={0.6}
                        metalness={0.1}
                    />
                </Box>
            ))}

            {/* Small decorative elements around buildings */}
            {/* Pathway markers */}
            <Box args={[0.3, 0.05, 3]} position={[0.5, 0.53, -1]} receiveShadow>
                <meshStandardMaterial color="#d4c4a8" roughness={0.8} />
            </Box>
            <Box args={[3, 0.05, 0.3]} position={[-0.5, 0.53, -2.5]} receiveShadow>
                <meshStandardMaterial color="#d4c4a8" roughness={0.8} />
            </Box>
        </group>
    );
};

export default React.memo(HousingCluster);
