"use client";

import { Canvas } from "@react-three/fiber";
import { Stars, Sparkles, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import Astronaut from "./Astronaut";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#050816] flex items-center pt-20">

            {/* Background Glow Effects */}
            <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-violet-600/20 blur-[180px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500/20 blur-[180px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left Content */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, staggerChildren: 0.2 }}
                    className="max-w-2xl text-center lg:text-left z-20"
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-sm text-gray-300 mb-8"
                    >
                        🚀 Space Innovation Platform
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-white"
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
                        className="mt-8 text-xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
                    >
                        Building immersive digital experiences that combine
                        technology, creativity, and exploration into a single
                        futuristic ecosystem.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-5 mt-10 justify-center lg:justify-start"
                    >
                        <button className="px-8 py-4 rounded-2xl bg-gradient-primary text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]">
                            Launch Mission
                        </button>

                        <button className="px-8 py-4 rounded-2xl glass glass-hover text-white font-bold text-lg transition-all duration-300">
                            Explore More
                        </button>
                    </motion.div>

                    {/* Stats Cards */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="grid grid-cols-3 gap-4 mt-16"
                    >
                        {[
                            { label: "Travelers", value: "50K+" },
                            { label: "Galaxies", value: "120+" },
                            { label: "Success", value: "99%" }
                        ].map((stat, i) => (
                            <div key={i} className="glass rounded-2xl p-5 border-t border-t-white/20">
                                <h3 className="text-3xl font-bold text-white mb-1">
                                    {stat.value}
                               </h3>
                                <p className="text-sm text-gray-400 font-medium">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right Side 3D Scene */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full lg:w-1/2 h-[600px] lg:h-[800px] absolute lg:relative inset-0 lg:inset-auto opacity-30 lg:opacity-100 pointer-events-none lg:pointer-events-auto"
                >
                    <Canvas
                        camera={{
                            position: [0, 0, 10],
                            fov: 45,
                        }}
                    >
                        {/* Cinematic Lighting */}
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
                        <pointLight position={[-10, -10, -5]} color="#8b5cf6" intensity={20} />
                        <pointLight position={[10, 0, 5]} color="#06b6d4" intensity={20} />

                        {/* Space Environment */}
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <Sparkles count={200} scale={12} size={2} speed={0.4} opacity={0.3} color="#8b5cf6" />
                        
                        {/* Primary Planet */}
                        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                            <mesh position={[4, 2, -6]} rotation={[0.2, 0.5, 0]}>
                                <sphereGeometry args={[2.5, 64, 64]} />
                                <meshStandardMaterial 
                                    color="#0f172a" 
                                    emissive="#06b6d4"
                                    emissiveIntensity={0.2}
                                    roughness={0.7}
                                    metalness={0.8}
                                />
                                {/* Atmosphere glow */}
                                <mesh scale={1.05}>
                                    <sphereGeometry args={[2.5, 32, 32]} />
                                    <meshBasicMaterial color="#06b6d4" transparent opacity={0.1} />
                                </mesh>
                            </mesh>
                        </Float>

                        {/* Secondary Moon */}
                        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                            <mesh position={[-4, -3, -4]}>
                                <sphereGeometry args={[0.8, 32, 32]} />
                                <meshStandardMaterial 
                                    color="#1e1e2f" 
                                    roughness={0.9} 
                                    metalness={0.1}
                                />
                            </mesh>
                        </Float>

                        {/* Orbit Ring 1 */}
                        <mesh rotation={[1.2, 0, 0]} position={[0, -0.5, -2]}>
                            <torusGeometry args={[4, 0.015, 16, 100]} />
                            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
                        </mesh>

                        {/* Orbit Ring 2 */}
                        <mesh rotation={[0.8, 0.5, 0]} position={[0, 0.5, -2]}>
                            <torusGeometry args={[5, 0.01, 16, 100]} />
                            <meshBasicMaterial color="#06b6d4" transparent opacity={0.3} />
                        </mesh>

                        <Astronaut />
                    </Canvas>
                </motion.div>
            </div>
        </section>
    );
}