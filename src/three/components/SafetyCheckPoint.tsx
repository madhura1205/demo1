import React from 'react';
import { Box } from '@react-three/drei';
import { LampPost, Board } from './PropLibrary';

const SafetyCheckpoint: React.FC = () => {
    return (
        <group position={[6, 0.3, 1]}>
            {/* Small security booth/kiosk */}
            <Box args={[1.5, 1.8, 1.5]} position={[0, 0.9, 0]} castShadow>
                <meshStandardMaterial color="#e8e8e8" roughness={0.4} metalness={0.2} />
            </Box>

            {/* Roof */}
            <Box args={[1.8, 0.2, 1.8]} position={[0, 1.9, 0]} castShadow>
                <meshStandardMaterial color="#c44536" roughness={0.6} />
            </Box>

            {/* Lamp posts for safety lighting */}
            <LampPost position={[-1.5, 0, -1]} />
            <LampPost position={[1.5, 0, -1]} />
            <LampPost position={[0, 0, 1.5]} />

            {/* Information board */}
            <Board position={[-2, 0, 0.5]} />

            {/* Platform base */}
            <mesh position={[0, -0.15, 0]} receiveShadow>
                <boxGeometry args={[5, 0.3, 4]} />
                <meshStandardMaterial color="#b8b8b8" roughness={0.8} />
            </mesh>
        </group>
    );
};

export default React.memo(SafetyCheckpoint);
