import React, { useMemo } from 'react';
import * as THREE from 'three';

const CurvedTerrain: React.FC = () => {
    const terrainGeometry = useMemo(() => {
        const size = 50;
        const segments = 64;
        const geometry = new THREE.PlaneGeometry(size, size, segments, segments);

        // Apply miniature world curvature (2-4% edge elevation)
        const positions = geometry.attributes.position;
        const maxDistance = size / 2;
        const curvatureStrength = 0.03; // 3% curvature

        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const z = positions.getY(i); // In PlaneGeometry, Y is actually Z when rotated

            // Calculate distance from center
            const distance = Math.sqrt(x * x + z * z);
            const normalizedDistance = distance / maxDistance;

            // Apply smooth curvature (quadratic falloff from center)
            const elevation = Math.pow(normalizedDistance, 2) * curvatureStrength * size;

            // Set Y position (which becomes Z after rotation)
            positions.setZ(i, elevation);
        }

        positions.needsUpdate = true;
        geometry.computeVertexNormals();

        return geometry;
    }, []);

    // Create texture for terrain with multiple zones
    const terrainMaterial = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            color: '#b8d4a8', // Soft green base
            roughness: 0.9,
            metalness: 0.1,
            flatShading: false,
        });
    }, []);

    return (
        <mesh
            geometry={terrainGeometry}
            material={terrainMaterial}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.5, 0]}
            receiveShadow
        />
    );
};

export default React.memo(CurvedTerrain);
