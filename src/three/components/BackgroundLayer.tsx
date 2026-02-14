import React from 'react';
import { Tree } from './PropLibrary';
import { Box } from '@react-three/drei';

const BackgroundLayer: React.FC = () => {
    // Distant trees and silhouettes at edges with higher elevation
    const backgroundElements = [
        // Far left trees
        { type: 'tree', position: [-18, 1.2, -8] as [number, number, number], scale: 1.5 },
        { type: 'tree', position: [-20, 1.3, -5] as [number, number, number], scale: 1.3 },
        { type: 'tree', position: [-19, 1.4, -2] as [number, number, number], scale: 1.4 },

        // Far right trees
        { type: 'tree', position: [18, 1.2, -6] as [number, number, number], scale: 1.4 },
        { type: 'tree', position: [20, 1.3, -3] as [number, number, number], scale: 1.2 },
        { type: 'tree', position: [19, 1.5, 0] as [number, number, number], scale: 1.6 },

        // Far back trees
        { type: 'tree', position: [-5, 1.8, -18] as [number, number, number], scale: 1.3 },
        { type: 'tree', position: [3, 1.7, -19] as [number, number, number], scale: 1.4 },
        { type: 'tree', position: [8, 1.9, -17] as [number, number, number], scale: 1.2 },

        // Building silhouettes
        { type: 'building', position: [-15, 2, -12] as [number, number, number], size: [2, 4, 2] },
        { type: 'building', position: [14, 2.2, -14] as [number, number, number], size: [2.5, 5, 2.5] },
        { type: 'building', position: [0, 2.5, -20] as [number, number, number], size: [3, 6, 3] },
    ];

    return (
        <group>
            {backgroundElements.map((element, index) => {
                if (element.type === 'tree') {
                    return (
                        <Tree
                            key={`tree-${index}`}
                            position={element.position}
                            scale={element.scale}
                        />
                    );
                } else {
                    const [width, height, depth] = element.size!;
                    return (
                        <Box
                            key={`building-${index}`}
                            args={[width, height, depth]}
                            position={[
                                element.position[0],
                                element.position[1] + height / 2,
                                element.position[2],
                            ]}
                            castShadow
                        >
                            <meshStandardMaterial
                                color="#a0a0a0"
                                roughness={0.8}
                                metalness={0.1}
                                transparent
                                opacity={0.6}
                            />
                        </Box>
                    );
                }
            })}
        </group>
    );
};

export default React.memo(BackgroundLayer);
