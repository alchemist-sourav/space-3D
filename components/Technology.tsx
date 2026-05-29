"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

export default function Technology() {
  const technologies = [
    {
      name: "Quantum Propulsion",
      desc: "Next-gen engine models operating at 99.9% efficiency in deep space environments.",
      icon: "⚡",
      color: "from-violet-500 to-fuchsia-500"
    },
    {
      name: "Neural Interface",
      desc: "Direct brain-to-ship communication protocols with zero-latency feedback loops.",
      icon: "🧠",
      color: "from-cyan-500 to-blue-500"
    },
    {
      name: "Adaptive Shielding",
      desc: "Smart hull technology that automatically reinforces against micro-meteorites.",
      icon: "🛡️",
      color: "from-emerald-500 to-teal-500"
    },
    {
      name: "Dark Matter Harvesting",
      desc: "Experimental energy collection arrays for sustained intergalactic travel.",
      icon: "🌌",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="technology" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-violet-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
          >
            Core Infrastructure
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Powered by Next-Gen Tech
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            We don&apos;t just use standard components. Our entire stack is custom-built from the ground up to support the extreme demands of interstellar travel.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <TiltCard key={tech.name} tiltAmount={12}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-3xl glass-hover group relative overflow-hidden h-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-2xl mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500">
                  {tech.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{tech.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10 group-hover:text-gray-300 transition-colors">
                  {tech.desc}
                </p>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
