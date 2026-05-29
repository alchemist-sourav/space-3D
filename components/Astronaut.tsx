"use client";

import { useGLTF, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Astronaut() {
    const group = useRef<THREE.Group>(null!);

    const { scene } = useGLTF("/models/astronaut.glb");

    useFrame((state) => {
        if (!group.current) return;

        // More responsive and noticeable cinematic cursor follow
        // pointer.x ranges from -1 (left) to 1 (right)
        // pointer.y ranges from -1 (bottom) to 1 (top)
        
        // Target rotations: Look at cursor
        const targetRotY = state.pointer.x * 0.5; 
        const targetRotX = -state.pointer.y * 0.2; // Invert Y for correct pitch (mouse up = look up)
        
        // Target positions: Slight parallax effect moving towards cursor
        const targetPosX = state.pointer.x * 0.5;
        const targetPosY = state.pointer.y * 0.2; // Base Y is 0 because the inner primitive has position [0, -2, 0]

        // Lerp rotation (0.1 speed for snappier follow)
        group.current.rotation.y += (targetRotY - group.current.rotation.y) * 0.1;
        group.current.rotation.x += (targetRotX - group.current.rotation.x) * 0.1;

        // Lerp position (0.05 speed for smoother floating parallax)
        group.current.position.x += (targetPosX - group.current.position.x) * 0.05;
        group.current.position.y += (targetPosY - group.current.position.y) * 0.05;
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
            <group ref={group}>
                <primitive
                    object={scene}
                    scale={1.5}
                    position={[0, -2, 0]}
                />
            </group>
        </Float>
    );
}

useGLTF.preload("/models/astronaut.glb");