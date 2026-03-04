"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Play, Activity } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Image from "next/image"

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
}

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollY } = useScroll()
    const y = useTransform(scrollY, [0, 500], [0, 200]) // Parallax effect

    const [count, setCount] = useState(0)

    // Number counter animation effect
    useEffect(() => {
        // Simplified counter for demo purposes - just increments last digit
        const interval = setInterval(() => {
            setCount(prev => (prev < 9 ? prev + 1 : 0))
        }, 150)

        return () => clearInterval(interval)
    }, [])

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900 text-white pt-20">

            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-black z-0" />
            <div className="absolute inset-0 opacity-10 bg-[url('/textures/rust-1.jpg')] bg-cover bg-center mix-blend-overlay z-0" />

            {/* Particle Effects (CSS based placeholder) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rust-600/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-copper-600/20 rounded-full blur-[80px] animate-pulse delay-1000" />
            </div>

            <div className="container relative z-10 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="space-y-8"
                >


                    <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                        Time <span className="text-gradient-earth">Refined</span>. <br />
                        Technology <span className="text-white">Redefined</span>.
                    </motion.h1>

                    <motion.p variants={fadeInUp} className="text-xl text-neutral-400 max-w-lg leading-relaxed">
                        Premium smartwatches forged with precision.
                        Where industrial aesthetics meet cutting-edge performance.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" variant="rust" className="group">
                            Explore Collection
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white group">
                            <Play className="mr-2 h-4 w-4 fill-white" />
                            Watch Showcase
                        </Button>
                    </motion.div>

                    <motion.div variants={fadeInUp} className="pt-8 flex items-center gap-8 border-t border-white/10">
                        <div>
                            <p className="text-3xl font-bold text-white">7<span className="text-gradient-earth">+</span></p>
                            <p className="text-xs text-neutral-500 uppercase tracking-wider">Days Battery</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">50<span className="text-gradient-earth">m</span></p>
                            <p className="text-xs text-neutral-500 uppercase tracking-wider">Water Resistance</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white flex">
                                0<span className="w-4 overflow-hidden inline-block text-center">{count}</span>
                                <span className="text-gradient-earth">s</span>
                            </p>
                            <p className="text-xs text-neutral-500 uppercase tracking-wider">Latency</p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    style={{ y }}
                    className="relative h-[500px] w-full flex items-center justify-center"
                >
                    {/* Circular frame */}
                    <div className="absolute w-[400px] h-[400px] border border-white/10 rounded-full animate-[spin_60s_linear_infinite]" />
                    <div className="absolute w-[300px] h-[300px] border border-rust-500/30 rounded-full animate-[spin_40s_linear_infinite_reverse]" />

                    {/* Watch Image */}
                    <div className="relative z-10 w-72 h-auto flex items-center justify-center">
                        <Image
                            src="/images/hero.png"
                            alt="RUST Smartwatch Hero"
                            width={500}
                            height={500}
                            priority
                            className="object-contain drop-shadow-[0_20px_50px_rgba(234,88,12,0.3)]"
                        />
                    </div>

                    {/* Floating elements */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-20 right-0 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center gap-3 pr-6"
                    >
                        <div className="w-10 h-10 bg-black/50 rounded-lg flex items-center justify-center border border-white/5">
                            <Activity className="h-6 w-6 text-rust-500" />
                        </div>
                        <div>
                            <span className="text-xs text-neutral-400 uppercase tracking-wider block">Heart Rate</span>
                            <span className="text-lg font-bold">72 <span className="text-xs font-normal text-neutral-500">BPM</span></span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-neutral-500 uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-rust-500 to-transparent" />
            </motion.div>
        </section>
    )
}
