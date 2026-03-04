"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Hammer, Users, Clock } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="bg-neutral-900 text-white min-h-screen">
            {/* Hero */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/textures/rust-texture.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-900" />
                <div className="container relative z-10 text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6"
                    >
                        Forged in <span className="text-gradient-earth">Resilience</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        We believe that technology should be as enduring as the materials it&apos;s built from.
                        RUST is a rebellion against planned obsolescence.
                    </motion.p>
                </div>
            </section>

            {/* Story Grid */}
            <section className="py-24 container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="aspect-[4/5] bg-neutral-800 rounded-2xl relative overflow-hidden group">
                        <Image
                            src="/images/watch-3.webp"
                            alt="RUST Craftsmanship"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold">The Art of Decay</h2>
                        <p className="text-neutral-400 leading-relaxed">
                            Our signature aesthetic is inspired by the natural oxidation process of metals.
                            Just as rust protects the steel beneath, our design language speaks to durability and protection.
                            Every RUST smartwatch is finished by hand, ensuring that no two pieces are exactly alike.
                        </p>
                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div>
                                <h3 className="text-4xl font-bold text-gradient-earth mb-2">2024</h3>
                                <p className="text-sm text-neutral-500">Founded in Seattle</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-gradient-earth mb-2">10k+</h3>
                                <p className="text-sm text-neutral-500">Community Members</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-neutral-950">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="p-8 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900 transition-colors">
                            <div className="w-16 h-16 bg-rust-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-rust-500">
                                <Hammer className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Uncompromising Build</h3>
                            <p className="text-neutral-400">Titanium Grade 5 cases and Sapphire crystal displays standard on all models.</p>
                        </div>
                        <div className="p-8 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900 transition-colors">
                            <div className="w-16 h-16 bg-rust-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-rust-500">
                                <Users className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Community Driven</h3>
                            <p className="text-neutral-400">Our roadmap is dictated by our users, not shareholders.</p>
                        </div>
                        <div className="p-8 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900 transition-colors">
                            <div className="w-16 h-16 bg-rust-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-rust-500">
                                <Clock className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Timeless Design</h3>
                            <p className="text-neutral-400">We don&apos;t follow trends. We build tools that last generations.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
