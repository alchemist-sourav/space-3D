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

        // Smooth cursor follow
        const targetX = state.pointer.x * 0.5;
        const targetY = state.pointer.y * 0.2;
        
        group.current.rotation.y += (targetX - group.current.rotation.y) * 0.05;
        group.current.rotation.x += (targetY - group.current.rotation.x) * 0.05;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5} floatingRange={[-0.2, 0.2]}>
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