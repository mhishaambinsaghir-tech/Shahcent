import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Shield, Zap, Award } from 'lucide-react';

export const About = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1595428774754-073212767030?auto=format&fit=crop&q=80&w=2000"
                        className="w-full h-full object-cover opacity-40 grayscale"
                        alt="SHAHCENT Heritage"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5 }}
                        className="text-6xl md:text-8xl font-serif gold-text-gradient mb-8"
                    >
                        Our Legacy
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1.5 }}
                        className="w-24 h-px bg-brand-gold mx-auto mb-8"
                    ></motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 1.5 }}
                        className="text-lg md:text-xl uppercase tracking-[0.5em] text-brand-gold-light"
                    >
                        Crafting the Immortal Scent
                    </motion.p>
                </div>
            </section>

            {/* The Vision */}
            <section className="py-40 bg-brand-black relative">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12 text-center"
                    >
                        <h2 className="text-sm uppercase tracking-[0.6em] text-brand-gold">The Vision</h2>
                        <p className="text-4xl md:text-6xl font-serif leading-tight text-white/90">
                            “Fragrance is the most intense form of memory.”
                        </p>
                        <p className="text-xl text-brand-gray leading-relaxed font-light tracking-wide italic">
                            SHAHCENT was born from a singular obsession: to create a fragrance that doesn't just fill a room, but commands it. We moved away from traditional sprays to pioneer the perfume bead—a concentrated vessel of pure olfactory power.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Art of the Bead */}
            <section className="py-40 border-y border-white/5 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <h3 className="text-4xl md:text-6xl font-serif">The Evolution of Olfaction</h3>
                        <p className="text-brand-gray text-lg leading-relaxed font-light">
                            Conventional perfumes are often diluted, losing their soul within hours. SHAHCENT beads are architected using a proprietary infusion process that locks high-concentration oils within a breathable matrix.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 text-brand-gold">
                                    <Zap size={20} />
                                    <span className="text-xs uppercase tracking-widest font-bold">Concentration</span>
                                </div>
                                <p className="text-sm text-brand-gray italic">40% oil concentration—double the industry standard for 'Extrait de Parfum'.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 text-brand-gold">
                                    <Shield size={20} />
                                    <span className="text-xs uppercase tracking-widest font-bold">Longevity</span>
                                </div>
                                <p className="text-sm text-brand-gray italic">Scent that sustains its profile for up to 48 hours without reapplication.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 border border-brand-gold/20 translate-x-4 translate-y-4"></div>
                        <img
                            src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1200"
                            alt="Fragrance Bead Technology"
                            className="relative z-10 w-full h-auto grayscale"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Small Batch Philosophy */}
            <section className="py-40 relative">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-16"
                    >
                        <div className="flex justify-center items-center space-x-8">
                            <div className="w-20 h-px bg-brand-gold/30"></div>
                            <Droplets className="text-brand-gold" size={32} />
                            <div className="w-20 h-px bg-brand-gold/30"></div>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif">Exclusivity by Design</h2>
                        <p className="text-xl text-brand-gray leading-relaxed font-light max-w-3xl mx-auto italic">
                            We do not mass produce. Each batch of SHAHCENT beads is mixed, aged, and bottled by hand in our private atelier. Using only the rarest Oud from Cambodia and Vetiver from Haiti, we ensure that every collector receives a masterpiece.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16">
                            {[
                                { label: "Limited Batches", icon: Award },
                                { label: "Pure Botanicals", icon: Droplets },
                                { label: "Global Sourcing", icon: Shield },
                                { label: "High Sillage", icon: Zap }
                            ].map((item, i) => (
                                <div key={i} className="space-y-4 text-center">
                                    <item.icon className="mx-auto text-brand-gold mb-4" size={24} />
                                    <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gray">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Final Call to Legacy */}
            <section className="py-60 bg-brand-black border-t border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 radial-highlight opacity-30"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <h3 className="text-4xl md:text-6xl font-serif italic">“Join the Inner Circle.”</h3>
                        <p className="text-lg text-brand-gray tracking-widest uppercase mb-12">Become a collector of the SHAHCENT legacy.</p>
                        <button className="px-16 py-6 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.4em] text-sm hover:bg-white hover:scale-105 transition-all duration-500">
                            Join the Legacy
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
