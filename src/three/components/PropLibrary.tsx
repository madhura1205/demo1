import React from 'react';
import { Cylinder, Box, Sphere } from '@react-three/drei';

// Simple bench prop
export const Bench: React.FC<{ position: [number, number, number] }> = ({ position }) => (
    <group position={position}>
        {/* Seat */}
        <Box args={[1.2, 0.1, 0.4]} position={[0, 0.3, 0]} castShadow>
            <meshStandardMaterial color="#8b6f47" roughness={0.8} />
        </Box>
        {/* Backrest */}
        <Box args={[1.2, 0.5, 0.1]} position={[0, 0.55, -0.15]} castShadow>
            <meshStandardMaterial color="#8b6f47" roughness={0.8} />
        </Box>
        {/* Legs */}
        <Box args={[0.1, 0.3, 0.1]} position={[-0.5, 0.15, 0.1]} castShadow>
            <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.3, 0.1]} position={[0.5, 0.15, 0.1]} castShadow>
            <meshStandardMaterial color="#654321" />
        </Box>
    </group>
);

// Lamp post with emissive glow
export const LampPost: React.FC<{ position: [number, number, number] }> = ({ position }) => (
    <group position={position}>
        {/* Post */}
        <Cylinder args={[0.08, 0.08, 2.5, 8]} position={[0, 1.25, 0]} castShadow>
            <meshStandardMaterial color="#2c2c2c" metalness={0.8} roughness={0.2} />
        </Cylinder>
        {/* Lamp head */}
        <Sphere args={[0.25, 16, 16]} position={[0, 2.6, 0]}>
            <meshStandardMaterial
                color="#ffd699"
                emissive="#ffd699"
                emissiveIntensity={1.5}
                toneMapped={false}
            />
        </Sphere>
        {/* Point light */}
        <pointLight
            position={[0, 2.6, 0]}
            color="#ffd699"
            intensity={2}
            distance={5}
            decay={2}
            castShadow
        />
    </group>
);

// Stylized tree
export const Tree: React.FC<{
    position: [number, number, number];
    scale?: number;
}> = ({ position, scale = 1 }) => (
    <group position={position} scale={scale}>
        {/* Trunk */}
        <Cylinder args={[0.15, 0.2, 1.5, 8]} position={[0, 0.75, 0]} castShadow>
            <meshStandardMaterial color="#6b4423" roughness={0.9} />
        </Cylinder>
        {/* Foliage - layered spheres for stylized look */}
        <Sphere args={[0.8, 12, 12]} position={[0, 1.8, 0]} castShadow>
            <meshStandardMaterial color="#4a7c3e" roughness={0.7} />
        </Sphere>
        <Sphere args={[0.6, 12, 12]} position={[0.3, 2.2, 0.2]} castShadow>
            <meshStandardMaterial color="#5a8c4e" roughness={0.7} />
        </Sphere>
        <Sphere args={[0.5, 12, 12]} position={[-0.2, 2.4, -0.1]} castShadow>
            <meshStandardMaterial color="#5a8c4e" roughness={0.7} />
        </Sphere>
    </group>
);

// Information board
export const Board: React.FC<{ position: [number, number, number] }> = ({ position }) => (
    <group position={position}>
        {/* Post */}
        <Cylinder args={[0.05, 0.05, 1.2, 8]} position={[0, 0.6, 0]} castShadow>
            <meshStandardMaterial color="#654321" />
        </Cylinder>
        {/* Board */}
        <Box args={[1, 0.6, 0.05]} position={[0, 1.5, 0]} castShadow>
            <meshStandardMaterial color="#e8d4b8" roughness={0.6} />
        </Box>
    </group>
);

// Stairs between levels
export const Stairs: React.FC<{
    position: [number, number, number];
    rotation?: [number, number, number];
    steps?: number;
}> = ({ position, rotation = [0, 0, 0], steps = 5 }) => (
    <group position={position} rotation={rotation}>
        {Array.from({ length: steps }).map((_, i) => (
            <Box
                key={i}
                args={[1.5, 0.15, 0.4]}
                position={[0, i * 0.15, i * 0.4]}
                castShadow
            >
                <meshStandardMaterial color="#a0a0a0" roughness={0.8} />
            </Box>
        ))}
    </group>
);

// Gentle ramp
export const Ramp: React.FC<{
    position: [number, number, number];
    rotation?: [number, number, number];
}> = ({ position, rotation = [0, 0, 0] }) => (
    <Box
        args={[2, 0.1, 3]}
        position={position}
        rotation={[Math.PI / 12, rotation[1], rotation[2]]}
        castShadow
    >
        <meshStandardMaterial color="#9c8f7f" roughness={0.8} />
    </Box>
);

// Small bush/grass cluster
export const GrassCluster: React.FC<{
    position: [number, number, number];
    count?: number;
}> = ({ position, count = 5 }) => (
    <group position={position}>
        {Array.from({ length: count }).map((_, i) => {
            const angle = (i / count) * Math.PI * 2;
            const radius = 0.2 + Math.random() * 0.1;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const height = 0.15 + Math.random() * 0.1;

            return (
                <Cylinder
                    key={i}
                    args={[0.03, 0.05, height, 6]}
                    position={[x, height / 2, z]}
                    rotation={[Math.random() * 0.2 - 0.1, 0, Math.random() * 0.2 - 0.1]}
                >
                    <meshStandardMaterial color="#6b8e4e" roughness={0.9} />
                </Cylinder>
            );
        })}
    </group>
);
