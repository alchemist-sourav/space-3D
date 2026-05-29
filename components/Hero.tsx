"use client";

import { Canvas } from "@react-three/fiber";
import { Stars, Sparkles, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { motion } from "framer-motion";
import { Suspense } from "react";
import Astronaut from "./Astronaut";
import MagneticElement from "./MagneticElement";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#050816] flex flex-col items-center pt-32">

            {/* Absolute 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                    {/* Cinematic Lighting */}
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
                    <pointLight position={[-10, -5, -5]} color="#8b5cf6" intensity={30} />
                    <pointLight position={[10, 0, 5]} color="#06b6d4" intensity={30} />

                    {/* Deep Space Environment */}
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <Sparkles count={300} scale={15} size={2} speed={0.4} opacity={0.3} color="#8b5cf6" />
                    
                    {/* Central Holographic Orbit Elements */}
                    <group position={[0, -2, -8]}>
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            {/* Inner Ring */}
                            <mesh rotation={[Math.PI / 3, 0, 0]}>
                                <torusGeometry args={[6, 0.02, 16, 100]} />
                                <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} />
                            </mesh>
                            {/* Outer Ring */}
                            <mesh rotation={[Math.PI / 4, Math.PI / 6, 0]}>
                                <torusGeometry args={[8, 0.01, 16, 100]} />
                                <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
                            </mesh>

                            {/* Glowing Energy Sphere (Halo Effect) - Moved DOWN behind the astronaut */}
                            <Sphere args={[2.5, 64, 64]} position={[0, -1, -2]}>
                                <MeshDistortMaterial 
                                    color="#8b5cf6" 
                                    emissive="#8b5cf6" 
                                    emissiveIntensity={1.5} 
                                    distort={0.4} 
                                    speed={2} 
                                />
                            </Sphere>
                        </Float>
                    </group>

                    {/* Main Astronaut Focal Point - Scaled up and placed appropriately */}
                    <group position={[0, -0.5, -2]} scale={[2, 2, 2]}>
                        <Suspense fallback={null}>
                            <Astronaut />
                        </Suspense>
                    </group>


                    {/* Post Processing for Cinematic Glow */}
                    <EffectComposer>
                        <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
                        <Vignette eskil={false} offset={0.1} darkness={1.1} />
                    </EffectComposer>
                </Canvas>
            </div>

            {/* UI Overlay Layer (Higher Z-Index) */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center pointer-events-none mt-10">

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-sm text-cyan-400 font-medium tracking-wide mb-6 shadow-[0_0_20px_rgba(6,182,212,0.2)] pointer-events-auto"
                >
                    🚀 Space Innovation Platform
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-white max-w-4xl drop-shadow-2xl"
                >
                    Shaping
                    <span className="text-gradient block mt-2">
                        Tomorrow&apos;s
                    </span>
                    Space Tech
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-6 text-xl text-gray-300 leading-relaxed max-w-2xl drop-shadow-md"
                >
                    Building immersive digital experiences that combine
                    technology, creativity, and exploration into a single
                    futuristic ecosystem.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-5 mt-8 justify-center pointer-events-auto"
                >
                    <MagneticElement>
                        <button className="px-10 py-4 rounded-full bg-gradient-primary text-white font-bold text-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]">
                            Launch Mission
                        </button>
                    </MagneticElement>

                    <MagneticElement>
                        <button className="px-10 py-4 rounded-full glass glass-hover text-white font-bold text-lg transition-all duration-300">
                            Explore More
                        </button>
                    </MagneticElement>
                </motion.div>

            </div>

            {/* Bottom Gradient Fade to transition to Features */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050816] to-transparent z-10 pointer-events-none" />
        </section>
    );
}