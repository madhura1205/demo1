import React, { useRef, useState } from 'react';
import { useListingStore } from '../../store/useListingStore';
import type { Mesh } from 'three';

interface HostelModelProps {
    id: string;
    position: [number, number, number];
    height?: number;
}

const HostelModel: React.FC<HostelModelProps> = ({ id, position, height = 2.5 }) => {
    const meshRef = useRef<Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const setSelectedListing = useListingStore((state) => state.setSelectedListing);

    const handleClick = (e: any) => {
        e.stopPropagation();
        setSelectedListing(id);
    };

    return (
        <mesh
            ref={meshRef}
            position={[position[0], height / 2, position[2]]}
            onClick={handleClick}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            castShadow
        >
            <boxGeometry args={[1.5, height, 1.5]} />
            <meshStandardMaterial
                color={hovered ? '#8bc34a' : '#7cb342'}
                roughness={0.6}
                metalness={0.1}
            />
        </mesh>
    );
};

export default React.memo(HostelModel);
