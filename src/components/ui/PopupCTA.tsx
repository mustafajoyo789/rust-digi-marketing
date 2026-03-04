"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Percent } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PopupCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 3000); // Show after 3 seconds

        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="fixed bottom-4 right-4 z-50 w-full max-w-sm p-4 md:bottom-8 md:right-8"
                >
                    <div className="relative overflow-hidden rounded-xl border border-rust-500/20 bg-neutral-900/95 p-6 shadow-2xl backdrop-blur-md">
                        {/* Background Glow Effect */}
                        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rust-500/20 blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-copper-500/10 blur-3xl" />

                        <div className="relative z-10">
                            <button
                                onClick={closePopup}
                                className="absolute -right-2 -top-2 rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-white transition-colors"
                                aria-label="Close"
                            >
                                <X className="h-4 w-4" />
                            </button>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 rounded-full bg-rust-500/10 p-3">
                                    <Percent className="h-6 w-6 text-rust-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-1">
                                        Get 20% OFF
                                    </h3>
                                    <p className="text-sm text-neutral-300 mb-4">
                                        Unlock exclusive savings on your first order. Use code{" "}
                                        <span className="font-mono font-bold text-accent-gold">
                                            RUST20
                                        </span>{" "}
                                        at checkout.
                                    </p>
                                    <Button
                                        variant="rust"
                                        size="sm"
                                        className="w-full font-bold shadow-lg shadow-rust-500/20"
                                        onClick={() => {
                                            // In a real app, this might copy code or redirect specifically
                                            closePopup();
                                        }}
                                    >
                                        Claim Offer
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
