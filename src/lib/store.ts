import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    name: string
    price: number
    image?: string
    color: string
    quantity: number
}

interface CartState {
    items: CartItem[]
    isOpen: boolean
    addItem: (item: Omit<CartItem, 'quantity'>) => void
    removeItem: (id: string, color: string) => void
    updateQuantity: (id: string, color: string, quantity: number) => void
    clearCart: () => void
    openCart: () => void
    closeCart: () => void
    toggleCart: () => void
}

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],
            isOpen: false,
            addItem: (newItem) =>
                set((state) => {
                    const existingItem = state.items.find(
                        (item) => item.id === newItem.id && item.color === newItem.color
                    )
                    if (existingItem) {
                        return {
                            items: state.items.map((item) =>
                                item.id === newItem.id && item.color === newItem.color
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                            isOpen: true, // Open cart when adding item
                        }
                    }
                    return { items: [...state.items, { ...newItem, quantity: 1 }], isOpen: true }
                }),
            removeItem: (id, color) =>
                set((state) => ({
                    items: state.items.filter((item) => !(item.id === id && item.color === color)),
                })),
            updateQuantity: (id, color, quantity) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id && item.color === color
                            ? { ...item, quantity: Math.max(1, quantity) }
                            : item
                    ),
                })),
            clearCart: () => set({ items: [] }),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
        }),
        {
            name: 'rust-cart-storage',
            partialize: (state) => ({ items: state.items }), // Only persist items
        }
    )
)
