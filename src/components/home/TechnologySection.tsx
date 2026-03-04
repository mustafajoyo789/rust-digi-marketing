"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Cpu, HeartPulse, BatteryCharging, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

const techTabs = [
    {
        id: "sensors",
        label: "Health Sensors",
        icon: HeartPulse,
        content: "Our BioActive sensor array monitors heart rate, blood oxygen (SpO2), and stress levels with clinical precision. The new ECG app allows for on-demand readings.",
        image: "/images/tech-sensors.jpg"
    },
    {
        id: "performance",
        label: "Processing Power",
        icon: Cpu,
        content: "Powered by the RUST Cortex-X1 chip, delivering 2x faster performance and 30% greater power efficiency. Navigate menus and launch apps instantly.",
        image: "/images/tech-chip.jpg"
    },
    {
        id: "battery",
        label: "Power Management",
        icon: BatteryCharging,
        content: "Endures up to 14 days in smartwatch mode and 60 hours in GPS mode. Fast charging gives one day of use in just 10 minutes.",
        image: "/images/tech-battery.jpg"
    },
    {
        id: "connectivity",
        label: "Smart Features",
        icon: Smartphone,
        content: "Seamlessly connects with iOS and Android. Receive notifications, make payments with RUST Pay, and control your smart home from your wrist.",
        image: "/images/tech-connect.jpg"
    }
]

export function TechnologySection() {
    const [activeTab, setActiveTab] = useState(techTabs[0].id)

    return (
        <section className="py-24 bg-neutral-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Innovation Forged in Detail</h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        Beneath the rugged exterior lies a powerhouse of advanced technology.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Tabs Navigation */}
                    <div className="space-y-4">
                        {techTabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full text-left p-6 rounded-xl transition-all duration-300 flex items-start gap-4 group",
                                    activeTab === tab.id
                                        ? "bg-white/10 border border-rust-500/50"
                                        : "hover:bg-white/5 border border-transparent"
                                )}
                            >
                                <div className={cn(
                                    "p-3 rounded-lg transition-colors",
                                    activeTab === tab.id ? "bg-rust-500 text-white" : "bg-white/10 text-neutral-400 group-hover:text-white"
                                )}>
                                    <tab.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className={cn("text-xl font-bold mb-2", activeTab === tab.id ? "text-white" : "text-neutral-400 group-hover:text-white")}>
                                        {tab.label}
                                    </h3>
                                    <AnimatePresence>
                                        {activeTab === tab.id && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="text-neutral-300 text-sm leading-relaxed"
                                            >
                                                {tab.content}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Visual Content */}
                    <div className="relative h-[500px] bg-neutral-800 rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center group">
                        <div className="absolute inset-0 bg-gradient-to-br from-rust-900/20 to-neutral-900/50 z-10" />
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={techTabs.find(t => t.id === activeTab)?.image || "/images/hero.png"}
                                    alt={techTabs.find(t => t.id === activeTab)?.label || "Technology"}
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* Decorative Elements */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-rust-500/10 blur-[100px] rounded-full pointer-events-none z-20" />
                    </div>
                </div>
            </div>
        </section>
    )
}
