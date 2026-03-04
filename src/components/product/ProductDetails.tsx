"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const tabs = [
    { id: 'specs', label: 'Specifications', content: 'Display: 1.4" AMOLED | Battery: 14 Days | Water Res: 5ATM | Connectivity: BT 5.3, GPS, NFC' },
    { id: 'feature', label: 'Key Features', content: 'Always-on Display, SpO2 Monitoring, Stress Tracking, Sleep Score, 100+ Sport Modes, Bluetooth Calling' },
    { id: 'box', label: 'In The Box', content: 'RUST Elite Chrono Watch, Magnetic Fast Charger, User Manual, Warranty Card, Extra Silicone Strap' },
]

export function ProductDetails() {
    const [activeTab, setActiveTab] = useState(tabs[0].id)

    return (
        <div className="my-16">
            <div className="flex border-b border-neutral-200 dark:border-neutral-800 mb-8 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "px-8 py-4 text-sm font-bold uppercase tracking-wider transition-colors relative whitespace-nowrap",
                            activeTab === tab.id ? "text-rust-500" : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                        )}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-rust-500"
                            />
                        )}
                    </button>
                ))}
            </div>

            <div className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-2xl min-h-[200px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-lg">
                            {tabs.find(t => t.id === activeTab)?.content}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
