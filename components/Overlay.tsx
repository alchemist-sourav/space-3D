"use client";

import { Scroll } from "@react-three/drei";

export default function Overlay() {
    return (
        <Scroll html style={{ width: '100%' }}>
            
            {/* Page 1: Hero */}
            <section className="h-screen w-full flex items-center px-8 md:px-24">
                <div className="max-w-3xl">
                    <p className="text-gray-400 uppercase tracking-[0.3em] text-sm mb-4">Oakley x Axiom Space</p>
                    <h1 className="text-6xl md:text-8xl font-bold text-white uppercase leading-[0.9] tracking-tighter mix-blend-difference">
                        Engineered<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">For The</span><br />
                        Unknown
                    </h1>
                    <p className="mt-8 text-gray-400 max-w-lg text-lg">
                        Pushing the boundaries of human endurance. The next generation of extravehicular mobility, starting with the visor.
                    </p>
                </div>
            </section>

            {/* Page 2: Visor Close-up */}
            <section className="h-screen w-full flex items-center justify-end px-8 md:px-24">
                <div className="max-w-xl text-right">
                    <div className="w-full flex justify-end mb-6">
                        <div className="w-16 h-[1px] bg-orange-500"></div>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-6">
                        Optical<br />Precision
                    </h2>
                    <p className="text-gray-400 text-lg ml-auto">
                        A revolutionary iridium coating process guarantees zero-distortion visibility even in the harshest UV environments of deep space. 
                    </p>
                </div>
            </section>

            {/* Page 3: Technology Profile */}
            <section className="h-screen w-full flex items-center px-8 md:px-24">
                <div className="max-w-xl">
                    <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter mb-8">
                        Advanced<br />Telemetry
                    </h2>
                    
                    <div className="space-y-6">
                        <div className="tech-border p-6 bg-black/50 backdrop-blur-sm">
                            <h3 className="text-white font-bold tracking-widest uppercase text-sm mb-2">Life Support UI</h3>
                            <p className="text-gray-400 text-sm">Real-time biometric overlay projected directly onto the inner optical shield.</p>
                        </div>
                        <div className="tech-border p-6 bg-black/50 backdrop-blur-sm">
                            <h3 className="text-white font-bold tracking-widest uppercase text-sm mb-2">Thermal Regulation</h3>
                            <p className="text-gray-400 text-sm">Active micro-climate control via embedded graphene conductive layers.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Page 4: CTA */}
            <section className="h-screen w-full flex items-center justify-center text-center px-8">
                <div className="max-w-3xl">
                    <h2 className="text-6xl md:text-8xl font-bold text-white uppercase tracking-tighter mb-8">
                        The Future<br />Is Now
                    </h2>
                    <button className="px-12 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors">
                        Explore The Suit
                    </button>
                    <div className="mt-24 text-gray-600 text-sm tracking-widest uppercase">
                        Axiom Space / Artemis III Mission
                    </div>
                </div>
            </section>

        </Scroll>
    );
}
