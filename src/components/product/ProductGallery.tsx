"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface ProductGalleryProps {
    images: string[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
    const [activeImage, setActiveImage] = useState(0)

    return (
        <div className="space-y-4">
            <div className="relative aspect-square bg-neutral-100 dark:bg-neutral-800 rounded-2xl overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center p-8"
                    >
                        <Image
                            src={images[activeImage]}
                            alt="Product Image"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            priority
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {images.map((img, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={cn(
                            "aspect-square rounded-xl overflow-hidden border-2 transition-all bg-neutral-100 dark:bg-neutral-800 relative",
                            activeImage === i ? "border-rust-500" : "border-transparent hover:border-neutral-300 dark:hover:border-neutral-700"
                        )}
                    >
                        <Image
                            src={img}
                            alt={`Thumbnail ${i + 1}`}
                            fill
                            className="object-cover opacity-70 hover:opacity-100 transition-opacity"
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}
