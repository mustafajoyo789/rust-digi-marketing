"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Eye, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { WishlistButton } from "@/components/wishlist/WishlistButton"

interface ProductCardProps {
    id: string
    name: string
    price: number
    image: string
    category: string
    className?: string
}

export function ProductCard({ id, name, price, image, category, className }: ProductCardProps) {
    return (
        <motion.div
            className={cn("group relative bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-lg border border-neutral-200 dark:border-neutral-800", className)}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                    <Button size="icon" variant="rust" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <ShoppingCart className="h-5 w-5" />
                    </Button>
                    <WishlistButton
                        item={{ id, name, price, image, color: 'rust' }} // Default color for card
                        className="w-10 h-10 bg-white rounded-md flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 hover:scale-100"
                    />
                    <Button size="icon" variant="outline" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 bg-white text-black hover:bg-neutral-200">
                        <Eye className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <p className="text-xs text-rust-500 font-medium tracking-wider mb-1">{category.toUpperCase()}</p>
                <Link href={`/product/${id}`}>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-rust-500 transition-colors">
                        {name}
                    </h3>
                </Link>
                <div className="flex items-center justify-between">
                    <span className="text-neutral-900 dark:text-white font-medium">${price.toFixed(2)}</span>
                    <Button variant="ghost" size="sm" className="h-8 text-xs hover:text-rust-500 p-0">
                        Learn More
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
