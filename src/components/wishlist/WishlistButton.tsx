"use client"

import { Heart } from "lucide-react"
import { useWishlistStore, WishlistItem } from "@/lib/wishlist"
import { cn } from "@/lib/utils"
// import { useEffect, useState } from "react" // Not strictly needed if we accept hydration mismatch on icon fill, but better to handle it. 
// Actually zustand persist + ssr can cause hydration errors. 
// Let's use a simple approach: only show fill after mount? 
// Or just let it be client-side only by not rendering until mount.

import { useEffect, useState } from "react"

interface WishlistButtonProps {
    item: WishlistItem
    className?: string
    iconSize?: number
}

export function WishlistButton({ item, className, iconSize = 20 }: WishlistButtonProps) {
    const { addItem, removeItem, isInWishlist } = useWishlistStore()
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return (
            <button className={cn("text-neutral-500 hover:text-rust-500 transition-colors", className)}>
                <Heart size={iconSize} />
            </button>
        )
    }

    const isIn = isInWishlist(item.id)

    const toggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault() // Prevent parent click (e.g. card link)
        e.stopPropagation()
        if (isIn) {
            removeItem(item.id)
        } else {
            addItem(item)
        }
    }

    return (
        <button
            onClick={toggleWishlist}
            aria-label={isIn ? "Remove from Wishlist" : "Add to Wishlist"}
            className={cn(
                "transition-colors hover:scale-110 active:scale-95",
                isIn ? "text-rust-500 fill-rust-500" : "text-neutral-500 hover:text-rust-500",
                className
            )}
        >
            <Heart size={iconSize} className={cn(isIn && "fill-current")} />
        </button>
    )
}
