"use client";

import { Canvas } from "@react-three/fiber";
import { ScrollControls, Stars, Environment, ContactShadows } from "@react-three/drei";
import AstronautDynamic from "./AstronautDynamic";
import Overlay from "./Overlay";
import { Suspense } from "react";

export default function Scene() {
    return (
        <div className="w-full h-screen bg-black absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <color attach="background" args={['#000000']} />
                
                {/* Cinematic High-Contrast Lighting */}
                <ambientLight intensity={0.2} />
                <directionalLight 
                    position={[5, 10, 5]} 
                    intensity={2} 
                    color="#ffffff" 
                    castShadow 
                />
                <spotLight 
                    position={[-5, 5, 5]} 
                    angle={0.5} 
                    penumbra={1} 
                    intensity={5} 
                    color="#ffffff" 
                />
                
                {/* Subtle amber rim light inspired by visor reflection */}
                <pointLight position={[0, -2, -5]} color="#ff5500" intensity={10} />

                <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
                
                {/* Environment map for realistic metallic reflections */}
                <Suspense fallback={null}>
                    <Environment preset="city" />
                </Suspense>

                {/* 4 pages of scroll. Damping controls the smoothness */}
                <ScrollControls pages={4} damping={0.25}>
                    
                    {/* The Astronaut handles its own scroll animations */}
                    <Suspense fallback={null}>
                        <AstronautDynamic />
                    </Suspense>
                    
                    {/* Shadow underneath */}
                    <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={10} blur={2} far={4} color="#000000" />

                    {/* HTML Overlays synchronized with scroll */}
                    <Overlay />

                </ScrollControls>
            </Canvas>
        </div>
    );
}
