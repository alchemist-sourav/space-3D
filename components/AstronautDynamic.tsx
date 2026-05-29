"use client";

import { useGLTF, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function AstronautDynamic() {
    const group = useRef<THREE.Group>(null!);
    
    // Using useScroll from drei to get scroll progress (0 to 1)
    const scroll = useScroll();
    const { scene } = useGLTF("/models/astronaut.glb");

    // Clone the materials to make sure we can tweak them if needed without affecting cache
    // For now we just use the loaded scene

    useFrame((state) => {
        if (!group.current) return;

        const offset = scroll.offset; // 0 at top, 1 at bottom

        // Page 1 (offset 0 to 0.25): Hero, floating in center
        // Page 2 (offset 0.25 to 0.5): Zooming into the helmet/visor
        // Page 3 (offset 0.5 to 0.75): Panning to the side
        // Page 4 (offset 0.75 to 1): Pulling back and down

        // Calculate target positions based on scroll segments
        const targetPosition = new THREE.Vector3(0, -2, 0);
        const targetRotation = new THREE.Euler(0, 0, 0);
        const targetScale = new THREE.Vector3(1.5, 1.5, 1.5);

        if (offset < 0.25) {
            // Page 1 -> 2 transition (Normal -> Visor close up)
            const progress = offset / 0.25;
            targetPosition.set(0, -2 + progress * -4, 0 + progress * 5);
            targetRotation.set(0, progress * (Math.PI / 8), 0);
        } else if (offset < 0.5) {
            // Page 2: Hold Visor close up
            targetPosition.set(0, -6, 5);
            targetRotation.set(0, Math.PI / 8, 0);
        } else if (offset < 0.75) {
            // Page 2 -> 3 transition (Visor -> Side profile)
            const progress = (offset - 0.5) / 0.25;
            targetPosition.set(0 + progress * 2, -6 + progress * 2, 5 - progress * 2);
            targetRotation.set(0, (Math.PI / 8) + progress * (Math.PI / 2), 0);
        } else {
            // Page 3 -> 4 transition (Side -> Pull back far)
            const progress = (offset - 0.75) / 0.25;
            targetPosition.set(2 - progress * 5, -4 - progress * 1, 3 - progress * 8);
            targetRotation.set(0, (Math.PI * 0.625) + progress * Math.PI, 0);
            targetScale.set(1.5 - progress * 0.5, 1.5 - progress * 0.5, 1.5 - progress * 0.5);
        }

        // Apply continuous floating animation on top of target position
        const t = state.clock.getElapsedTime();
        targetPosition.y += Math.sin(t) * 0.1;

        // Apply mouse tracking on top of target rotation
        const mouseX = state.pointer.x * 0.1;
        const mouseY = state.pointer.y * 0.1;
        targetRotation.y += mouseX;
        targetRotation.x += mouseY;

        // Smoothly interpolate current transform to target transform
        group.current.position.lerp(targetPosition, 0.05);
        group.current.scale.lerp(targetScale, 0.05);
        
        // Quaternions are better for smooth rotation interpolation
        const currentQuat = new THREE.Quaternion().setFromEuler(group.current.rotation);
        const targetQuat = new THREE.Quaternion().setFromEuler(targetRotation);
        currentQuat.slerp(targetQuat, 0.05);
        group.current.rotation.setFromQuaternion(currentQuat);
    });

    return (
        <group ref={group} position={[0, -2, 0]} scale={[1.5, 1.5, 1.5]}>
            <primitive object={scene} />
        </group>
    );
}

useGLTF.preload("/models/astronaut.glb");
