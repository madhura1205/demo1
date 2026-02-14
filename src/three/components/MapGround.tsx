import React from 'react';
import { Plane } from '@react-three/drei';

const MapGround: React.FC = () => {
    return (
        <Plane
            args={[50, 50]}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.5, 0]}
            receiveShadow
        >
            <meshStandardMaterial
                color="#b8d4a8"
                roughness={0.8}
                metalness={0.2}
            />
        </Plane>
    );
};

export default React.memo(MapGround);
