import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { useSelectedWingStore, useWingActions } from '../../store/useSelectedWingStore';

interface BuildingProps {
    id: string;
    position: [number, number, number];
    rotation?: [number, number, number];
    scale?: [number, number, number];
    color?: string;
}

const Building: React.FC<BuildingProps> = ({
    id,
    position,
    rotation = [0, 0, 0],
    scale = [1, 1, 1],
    color = '#e5f0d0' // Default neutral
}) => {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);
    const { selectWing } = useWingActions();
    const selectedWingId = useSelectedWingStore((state) => state.selectedWingId);

    const isSelected = selectedWingId === id;

    useCursor(hovered);

    // Animation refs for smooth transitions
    const targetScale = hovered ? 1.05 : 1;
    const targetY = position[1] + (hovered ? 0.2 : 0);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Smooth scale
            meshRef.current.scale.lerp(new THREE.Vector3(scale[0] * targetScale, scale[1] * targetScale, scale[2] * targetScale), delta * 5);

            // Smooth float
            meshRef.current.position.lerp(new THREE.Vector3(position[0], targetY, position[2]), delta * 5);

            // Idle animation
            if (!hovered && !isSelected) {
                meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
            }
        }
    });

    const handleClick = (e: any) => {
        e.stopPropagation();
        selectWing(isSelected ? null : id);
    };

    return (
        <group
            ref={meshRef}
            position={position}
            rotation={rotation}
            onClick={handleClick}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            {/* Building Body - Stylized Box with Bevels */}
            <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
                <boxGeometry args={[3, 3, 3]} />
                <meshStandardMaterial
                    color={isSelected ? '#c3d8b9' : (hovered ? '#dbe8c5' : color)}
                    roughness={0.8}
                    metalness={0.1}
                />
            </mesh>

            {/* Roof */}
            <mesh castShadow position={[0, 3.2, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[2.5, 1, 4]} />
                <meshStandardMaterial color={isSelected ? '#a1b5d8' : '#728291'} roughness={0.9} />
            </mesh>

            {/* Windows (Simple details) */}
            <mesh position={[0.8, 2, 1.51]}>
                <planeGeometry args={[0.8, 1]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>
            <mesh position={[-0.8, 2, 1.51]}>
                <planeGeometry args={[0.8, 1]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>
            <mesh position={[0.8, 0.8, 1.51]}>
                <planeGeometry args={[0.8, 1]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>
            <mesh position={[-0.8, 0.8, 1.51]}>
                <planeGeometry args={[0.8, 1]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>

            {/* Entrance Highlight */}
            {isSelected && (
                <pointLight position={[0, 1, 2]} intensity={1} color="#c3d8b9" distance={5} />
            )}
        </group>
    );
};

export default Building;
