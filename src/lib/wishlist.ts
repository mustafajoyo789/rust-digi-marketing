import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface WishlistItem {
    id: string
    name: string
    price: number
    image?: string
    color: string
}

interface WishlistState {
    items: WishlistItem[]
    addItem: (item: WishlistItem) => void
    removeItem: (id: string) => void
    isInWishlist: (id: string) => boolean
    clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (newItem) => {
                const { items } = get()
                if (!items.some(i => i.id === newItem.id)) {
                    set({ items: [...items, newItem] })
                }
            },
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                })),
            isInWishlist: (id) => get().items.some((item) => item.id === id),
            clearWishlist: () => set({ items: [] }),
        }),
        {
            name: 'rust-wishlist-storage',
        }
    )
)
