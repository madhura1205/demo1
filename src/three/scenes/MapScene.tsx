import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import gsap from 'gsap';
import Building from '../components/Building';
import { Tree, LampPost, Bench } from '../components/PropLibrary';
import { useSelectedWingStore } from '../../store/useSelectedWingStore';

const CameraController: React.FC = () => {
    const { camera, controls } = useThree();
    const selectedWingId = useSelectedWingStore((state) => state.selectedWingId);

    useEffect(() => {
        if (selectedWingId) {
            // Zoom to selected building
            const targetPos = selectedWingId === 'wing-a' ? { x: -6, z: -6 } :
                selectedWingId === 'wing-b' ? { x: 6, z: -6 } :
                    selectedWingId === 'wing-c' ? { x: -6, z: 6 } :
                        { x: 6, z: 6 }; // wing-d

            gsap.to(camera.position, {
                x: targetPos.x + 8,
                y: 6,
                z: targetPos.z + 8,
                duration: 1,
                ease: 'power2.inOut'
            });

            if (controls) {
                // @ts-ignore
                gsap.to(controls.target, {
                    x: targetPos.x,
                    y: 0,
                    z: targetPos.z,
                    duration: 1,
                    ease: 'power2.inOut'
                });
            }
        } else {
            // Reset to overview
            gsap.to(camera.position, {
                x: 15,
                y: 15,
                z: 15,
                duration: 1.2,
                ease: 'power2.inOut'
            });

            if (controls) {
                // @ts-ignore
                gsap.to(controls.target, {
                    x: 0,
                    y: 0,
                    z: 0,
                    duration: 1.2,
                    ease: 'power2.inOut'
                });
            }
        }
    }, [selectedWingId, camera, controls]);

    return <OrbitControls makeDefault enableZoom={true} enablePan={true} maxPolarAngle={Math.PI / 2.2} minDistance={5} maxDistance={30} />;
};

const MapScene: React.FC = () => {
    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.7} color="#fffcf7" />
            <directionalLight
                position={[10, 20, 10]}
                intensity={1.2}
                color="#fffcf7"
                castShadow
                shadow-mapSize={[1024, 1024]}
            />
            {/* Soft fill light */}
            <directionalLight position={[-10, 5, -10]} intensity={0.3} color="#c3d8b9" />

            <CameraController />

            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#e5f0d0" />
            </mesh>

            {/* Buildings - Campus Layout */}
            <Building id="wing-a" position={[-6, 0, -6]} color="#ffffff" rotation={[0, 0, 0]} />
            <Building id="wing-b" position={[6, 0, -6]} color="#ffffff" rotation={[0, 0, 0]} />
            <Building id="wing-c" position={[-6, 0, 6]} color="#ffffff" rotation={[0, 0, 0]} />
            <Building id="wing-d" position={[6, 0, 6]} color="#ffffff" rotation={[0, 0, 0]} />

            {/* Pathways */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
                <planeGeometry args={[4, 20]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
                <planeGeometry args={[20, 4]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>
            {/* Central circular plaza */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
                <circleGeometry args={[4, 32]} />
                <meshStandardMaterial color="#fffcf7" />
            </mesh>


            {/* Props - Trees & Details */}
            <group>
                <Tree position={[-2, 0, -2]} scale={0.8} />
                <Tree position={[2, 0, 2]} scale={0.8} />
                <Tree position={[-2, 0, 2]} scale={0.7} />
                <Tree position={[2, 0, -2]} scale={0.9} />

                <Tree position={[-10, 0, 0]} scale={1.2} />
                <Tree position={[10, 0, 0]} scale={1.1} />
                <Tree position={[0, 0, -10]} scale={1.2} />
                <Tree position={[0, 0, 10]} scale={1.1} />

                <Bench position={[3, 0, 3]} />
                <Bench position={[-3, 0, -3]} />

                <LampPost position={[1.5, 0, 1.5]} />
                <LampPost position={[-1.5, 0, -1.5]} />
            </group>

            {/* Soft shadows for grounded feel */}
            <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.25} far={10} color="#728291" />

            {/* Fog for depth */}
            <fog attach="fog" args={['#e5f0d0', 15, 40]} />
        </>
    );
};

export default MapScene;
