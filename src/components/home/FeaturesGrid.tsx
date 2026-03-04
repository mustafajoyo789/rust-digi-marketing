"use client"

import { Battery, Activity, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

const features = [
    {
        icon: Battery,
        title: "Endurance Engineered",
        description: "7+ days of battery life on a single charge. Built to outlast your toughest adventures."
    },
    {
        icon: Activity,
        title: "Precision Performance",
        description: "Advanced biometric sensors for heart rate, SpO2, and sleep tracking with clinical accuracy."
    },
    {
        icon: ShieldCheck,
        title: "Timeless Design",
        description: "Forged from aerospace-grade titanium and sapphire crystal. Indestructible elegance."
    }
]

export function FeaturesGrid() {
    return (
        <section className="py-24 bg-white dark:bg-neutral-900">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-12"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                        >
                            <div className="p-4 bg-rust-100 dark:bg-rust-900/20 rounded-full text-rust-600 dark:text-rust-500">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold">{feature.title}</h3>
                            <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
