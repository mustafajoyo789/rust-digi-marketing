"use client"

import { useState } from "react"
import { Star, Truck, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useCartStore } from "@/lib/store"
import { WishlistButton } from "@/components/wishlist/WishlistButton"

export function ProductInfo() {
    const [selectedColor, setSelectedColor] = useState("rust")
    const addItem = useCartStore((state) => state.addItem)

    const handleAddToCart = () => {
        addItem({
            id: "1", // Hardcoded ID for demo
            name: "RUST Elite Chrono",
            price: 499,
            image: "/images/watch-1.jpg",
            color: selectedColor,
            // quantity is handled by store
        })
    }

    return (
        <div className="space-y-8">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-rust-500 text-white text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider">New Arrival</span>
                    <div className="flex items-center text-rust-500 text-sm">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 font-bold">4.9</span>
                        <span className="text-neutral-500 ml-1">(128 reviews)</span>
                    </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">RUST Elite Chrono</h1>
                <p className="text-2xl text-rust-500 font-bold">$499.00</p>
            </div>

            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                The pinnacle of industrial design. Forged from Grade 5 Titanium with a sapphire crystal display.
                Features our advanced BioActive sensor array and 14-day battery life.
            </p>

            {/* Color Selection */}
            <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-3">Color: <span className="text-neutral-500 font-normal capitalize">{selectedColor}</span></h3>
                <div className="flex gap-3">
                    {['rust', 'charcoal', 'copper'].map((color) => (
                        <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={cn(
                                "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center",
                                selectedColor === color ? "border-rust-500 scale-110" : "border-transparent hover:scale-110"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full border border-black/10 shadow-sm",
                                color === 'rust' && "bg-rust-500",
                                color === 'charcoal' && "bg-neutral-800",
                                color === 'copper' && "bg-copper-600"
                            )} />
                        </button>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
                <Button
                    size="lg"
                    variant="rust"
                    className="flex-1 text-lg"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </Button>
                <WishlistButton
                    item={{
                        id: "1",
                        name: "RUST Elite Chrono",
                        price: 499,
                        image: "/images/watch-1.jpg",
                        color: selectedColor
                    }}
                    className="w-14 h-14 border-2 border-neutral-200 dark:border-neutral-800 rounded-lg flex items-center justify-center hover:border-rust-500"
                    iconSize={24}
                />
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                    <Truck className="h-5 w-5 text-rust-500" />
                    <span>Free Express Shipping</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                    <ShieldCheck className="h-5 w-5 text-rust-500" />
                    <span>Lifetime Warranty</span>
                </div>
            </div>
        </div>
    )
}
