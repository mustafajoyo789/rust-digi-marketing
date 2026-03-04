"use client"

import { Button } from "@/components/ui/Button"
import { motion } from "framer-motion"
import Image from "next/image"

export function DifferenceSection() {
    return (
        <section className="py-24 bg-neutral-900 text-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('/textures/rust-texture.jpg')] bg-cover bg-center mix-blend-overlay" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl group">
                            <Image
                                src="/images/watch-hero.webp"
                                alt="RUST Lifestyle"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                        {/* Parallax/Floating Element */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-rust-600 rounded-full blur-[80px] opacity-20" />
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                            Not Just a Watch. <br />
                            <span className="text-rust-500">A Statement.</span>
                        </h2>
                        <p className="text-lg text-neutral-400 leading-relaxed">
                            In a world of disposable tech, RUST stands for permanence. We don&apos;t just build smartwatches;
                            we craft heirlooms. Using oxidized metals and industrial-grade materials, every piece tells a story of resilience.
                        </p>
                        <ul className="space-y-4">
                            {['Hand-finished casing', 'Sustainable materials', 'Lifetime warranty basics'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-neutral-300">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rust-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" size="lg" className="border-rust-500 text-rust-500 hover:bg-rust-500 hover:text-white">
                            Read Our Story
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
