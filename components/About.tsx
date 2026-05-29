"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
              The Mission
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Pioneering the Next Era of
              <span className="text-gradient block"> Space Exploration</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We believe the future of humanity lies among the stars. Our platform bridges the gap between complex aerospace engineering and accessible digital experiences, empowering a new generation of explorers, creators, and innovators.
            </p>
            
            <div className="flex gap-4">
              <div className="glass p-4 rounded-2xl flex-1 border-l-2 border-l-violet-500">
                <h4 className="text-2xl font-bold text-white mb-1">10x</h4>
                <p className="text-sm text-gray-400">Faster mission planning</p>
              </div>
              <div className="glass p-4 rounded-2xl flex-1 border-l-2 border-l-cyan-500">
                <h4 className="text-2xl font-bold text-white mb-1">100%</h4>
                <p className="text-sm text-gray-400">Sustainable tech focus</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] w-full rounded-3xl overflow-hidden glass p-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-cyan-500/20 mix-blend-overlay z-10 rounded-3xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=2000&auto=format&fit=crop" 
              alt="Space station in orbit" 
              className="w-full h-full object-cover rounded-[22px]"
            />
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-2xl shadow-2xl z-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-xl">🌍</span>
              </div>
              <div>
                <p className="text-white font-bold">Global Coverage</p>
                <p className="text-xs text-gray-400">Active monitoring</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
