import React from 'react';
import { Tree, Bench, GrassCluster } from './PropLibrary';

const GardenZone: React.FC = () => {
    return (
        <group position={[-6, 0.5, 2]}>
            {/* Tree cluster */}
            <Tree position={[0, 0, 0]} scale={1.2} />
            <Tree position={[1.5, 0, 0.8]} scale={0.9} />
            <Tree position={[-1.2, 0, 1]} scale={1.0} />
            <Tree position={[0.5, 0, 2]} scale={0.85} />

            {/* Benches for social area */}
            <Bench position={[0, 0, -1.5]} />
            <Bench position={[2, 0, -1.3]} />

            {/* Grass clusters */}
            <GrassCluster position={[-0.8, 0, -0.5]} count={6} />
            <GrassCluster position={[1.8, 0, 0.5]} count={5} />
            <GrassCluster position={[-1.5, 0, 1.8]} count={7} />

            {/* Platform base */}
            <mesh position={[0, -0.25, 0]} receiveShadow>
                <boxGeometry args={[6, 0.5, 5]} />
                <meshStandardMaterial color="#a8c4a8" roughness={0.8} />
            </mesh>
        </group>
    );
};

export default React.memo(GardenZone);
