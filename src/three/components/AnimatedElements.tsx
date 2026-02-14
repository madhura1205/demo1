import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Tree } from './PropLibrary';
import type { Group } from 'three';

const AnimatedElements: React.FC = () => {
    const treeGroupRef = useRef<Group>(null);

    // Subtle tree sway animation
    useFrame((state) => {
        if (treeGroupRef.current) {
            treeGroupRef.current.children.forEach((tree, index) => {
                const offset = index * 0.5;
                const swayAmount = Math.sin(state.clock.elapsedTime * 0.3 + offset) * 0.02;
                tree.rotation.z = swayAmount;
            });
        }
    });

    return (
        <group ref={treeGroupRef}>
            {/* These trees will have subtle sway animation */}
            <Tree position={[-8, 0.5, 4]} scale={1.1} />
            <Tree position={[7, 0.3, 6]} scale={0.95} />
            <Tree position={[-4, 0.4, 7]} scale={1.05} />
        </group>
    );
};

export default React.memo(AnimatedElements);
