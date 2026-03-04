"use client"

import { useEffect, useState } from "react"
import { useWishlistStore } from "@/lib/wishlist"
import { ExternalLink, Heart, Trash2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { useCartStore } from "@/lib/store"

export default function WishlistPage() {
    const { items, removeItem } = useWishlistStore()
    const addItemToCart = useCartStore(state => state.addItem)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) return null

    return (
        <div className="container mx-auto px-4 md:px-6 py-24">
            <div className="flex items-center gap-4 mb-12">
                <Heart className="h-8 w-8 text-rust-500" />
                <h1 className="text-4xl font-bold">My Wishlist</h1>
                <span className="bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full text-sm font-bold text-neutral-500">
                    {items.length}
                </span>
            </div>

            {items.length === 0 ? (
                <div className="text-center py-24 bg-neutral-50 dark:bg-neutral-900 rounded-2xl">
                    <Heart className="h-16 w-16 mx-auto text-neutral-300 mb-6" />
                    <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
                    <p className="text-neutral-500 mb-8">Save items you love to revisit later.</p>
                    <Link href="/collection">
                        <Button variant="rust" size="lg">Explore Collection</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="group relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden hover:border-rust-500/50 transition-colors">
                            <div className="aspect-square bg-neutral-100 dark:bg-neutral-800 relative overflow-hidden">
                                {item.image && (
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${item.image})` }}
                                    />
                                )}
                                {/* Actions Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="p-3 bg-white rounded-full text-red-500 hover:bg-neutral-100 transition-colors"
                                        title="Remove"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                    <Link href={`/product/${item.id}`}>
                                        <button className="p-3 bg-white rounded-full text-neutral-900 hover:bg-neutral-100 transition-colors" title="View Product">
                                            <ExternalLink size={20} />
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg">{item.name}</h3>
                                        <p className="text-sm text-neutral-500">{item.color}</p>
                                    </div>
                                    <p className="font-bold text-rust-500">${item.price}</p>
                                </div>

                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={() => addItemToCart({
                                        id: item.id,
                                        name: item.name,
                                        price: item.price,
                                        image: item.image,
                                        color: item.color
                                        // quantity handled by cart default
                                    })}
                                >
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
