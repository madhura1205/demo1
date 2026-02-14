import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Building3DProps {
    mousePosition: { x: number; y: number };
}

const Building3D: React.FC<Building3DProps> = ({ mousePosition }) => {
    const buildingRef = useRef<THREE.Group>(null);

    // Smooth parallax rotation based on mouse position
    useFrame(() => {
        if (buildingRef.current) {
            buildingRef.current.rotation.y = THREE.MathUtils.lerp(
                buildingRef.current.rotation.y,
                mousePosition.x * 0.3,
                0.05
            );
            buildingRef.current.rotation.x = THREE.MathUtils.lerp(
                buildingRef.current.rotation.x,
                -mousePosition.y * 0.2,
                0.05
            );
        }
    });

    return (
        <group ref={buildingRef} position={[0, -1, 0]}>
            {/* Foundation - Concrete Base */}
            <RoundedBox
                args={[3.5, 0.4, 3.5]}
                position={[0, 0, 0]}
                radius={0.1}
                smoothness={4}
                castShadow
                receiveShadow
            >
                <meshStandardMaterial
                    color="#d0d0d0"
                    roughness={0.8}
                    metalness={0.2}
                />
            </RoundedBox>

            {/* Floor 1 - Main Living Unit */}
            <group position={[0, 0.8, 0]}>
                {/* Main structure */}
                <RoundedBox
                    args={[3, 1.2, 3]}
                    radius={0.08}
                    smoothness={4}
                    castShadow
                    receiveShadow
                >
                    <meshStandardMaterial
                        color="#f5f5f5"
                        roughness={0.3}
                        metalness={0.1}
                    />
                </RoundedBox>

                {/* Glass windows - Front */}
                {[-0.8, 0, 0.8].map((x, i) => (
                    <RoundedBox
                        key={`window-f1-${i}`}
                        args={[0.5, 0.8, 0.05]}
                        position={[x, 0, 1.53]}
                        radius={0.05}
                        smoothness={4}
                    >
                        <MeshTransmissionMaterial
                            transmission={0.95}
                            thickness={0.2}
                            roughness={0.1}
                            chromaticAberration={0.03}
                            anisotropy={0.1}
                            color="#a1b5d8"
                        />
                    </RoundedBox>
                ))}

                {/* Wood accent - vertical */}
                <mesh position={[1.6, 0, 0]} castShadow>
                    <cylinderGeometry args={[0.08, 0.08, 1.2, 16]} />
                    <meshStandardMaterial color="#d4a574" roughness={0.6} />
                </mesh>
            </group>

            {/* Floor 2 - Offset Right */}
            <group position={[0.3, 2.2, 0]}>
                <RoundedBox
                    args={[2.8, 1.2, 2.8]}
                    radius={0.08}
                    smoothness={4}
                    castShadow
                    receiveShadow
                >
                    <meshStandardMaterial
                        color="#ffffff"
                        roughness={0.3}
                        metalness={0.1}
                    />
                </RoundedBox>

                {/* Glass windows */}
                {[-0.7, 0, 0.7].map((x, i) => (
                    <RoundedBox
                        key={`window-f2-${i}`}
                        args={[0.5, 0.8, 0.05]}
                        position={[x, 0, 1.43]}
                        radius={0.05}
                        smoothness={4}
                    >
                        <MeshTransmissionMaterial
                            transmission={0.95}
                            thickness={0.2}
                            roughness={0.1}
                            chromaticAberration={0.03}
                            color="#a1b5d8"
                        />
                    </RoundedBox>
                ))}

                {/* Wood accent */}
                <mesh position={[-1.5, 0, 0]} castShadow>
                    <cylinderGeometry args={[0.08, 0.08, 1.2, 16]} />
                    <meshStandardMaterial color="#d4a574" roughness={0.6} />
                </mesh>
            </group>

            {/* Floor 3 - Offset Left */}
            <group position={[-0.3, 3.6, 0]}>
                <RoundedBox
                    args={[2.5, 1.2, 2.5]}
                    radius={0.08}
                    smoothness={4}
                    castShadow
                    receiveShadow
                >
                    <meshStandardMaterial
                        color="#f5f5f5"
                        roughness={0.3}
                        metalness={0.1}
                    />
                </RoundedBox>

                {/* Glass windows */}
                {[-0.6, 0.6].map((x, i) => (
                    <RoundedBox
                        key={`window-f3-${i}`}
                        args={[0.5, 0.8, 0.05]}
                        position={[x, 0, 1.28]}
                        radius={0.05}
                        smoothness={4}
                    >
                        <MeshTransmissionMaterial
                            transmission={0.95}
                            thickness={0.2}
                            roughness={0.1}
                            chromaticAberration={0.03}
                            color="#a1b5d8"
                        />
                    </RoundedBox>
                ))}
            </group>

            {/* Rooftop Garden */}
            <group position={[-0.3, 4.5, 0]}>
                <RoundedBox
                    args={[2.5, 0.3, 2.5]}
                    radius={0.08}
                    smoothness={4}
                    castShadow
                >
                    <meshStandardMaterial
                        color="#c3d8b9"
                        roughness={0.4}
                    />
                </RoundedBox>

                {/* Stylized trees */}
                {[-0.6, 0, 0.6].map((x, i) => (
                    <mesh key={`tree-${i}`} position={[x, 0.4, 0]} castShadow>
                        <sphereGeometry args={[0.2, 16, 16]} />
                        <meshStandardMaterial color="#a8c99a" roughness={0.5} />
                    </mesh>
                ))}
            </group>

            {/* Safety Shield - Floating Ring */}
            <SafetyShield />
        </group>
    );
};

const SafetyShield: React.FC = () => {
    const shieldRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (shieldRef.current) {
            shieldRef.current.rotation.y = clock.getElapsedTime() * 0.2;
        }
    });

    return (
        <mesh ref={shieldRef} position={[0, 2.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.5, 0.08, 16, 64]} />
            <meshStandardMaterial
                color="#a1b5d8"
                transparent
                opacity={0.4}
                emissive="#a1b5d8"
                emissiveIntensity={0.3}
                roughness={0.2}
                metalness={0.8}
            />
        </mesh>
    );
};

export default Building3D;
