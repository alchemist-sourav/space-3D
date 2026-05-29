"use client";

import { motion, Variants } from "framer-motion";
import TiltCard from "./TiltCard";

export default function Features() {
    const features = [
        {
            title: "Immersive Experience",
            desc: "Interactive space exploration with smooth animations and high-performance WebGL rendering.",
            icon: "🌌"
        },
        {
            title: "Advanced Technology",
            desc: "Powered by modern web technologies, pushing the boundaries of what's possible in the browser.",
            icon: "🚀"
        },
        {
            title: "Future Ready",
            desc: "Built for scalability, performance, and innovation to adapt to the next generation of spatial computing.",
            icon: "✨"
        },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section id="features" className="bg-[#050816] py-32 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Why Choose Us
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        We deliver unparalleled digital experiences that bridge the gap between imagination and reality.
                    </motion.p>
                </div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {features.map((item) => (
                        <TiltCard key={item.title} tiltAmount={10}>
                            <motion.div
                                variants={cardVariants}
                                className="glass p-10 rounded-[2rem] glass-hover group relative overflow-hidden h-full"
                            >
                                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500" />
                                
                                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-500 shadow-[0_0_30px_transparent] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                                    {item.icon}
                                </div>

                                <h3 className="text-2xl font-semibold text-white mb-4">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                    {item.desc}
                                </p>
                            </motion.div>
                        </TiltCard>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}