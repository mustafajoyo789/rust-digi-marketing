"use client"

import { useState, useEffect, Suspense } from "react"
import { FilterSidebar, FilterState } from "@/components/collection/FilterSidebar"
import { ProductGrid } from "@/components/collection/ProductGrid"
import { Button } from "@/components/ui/Button"
import { SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { products, Product } from "@/lib/products"
import { useSearchParams } from "next/navigation"

function CollectionContent() {
    const searchParams = useSearchParams()
    const searchQuery = searchParams.get('search') || ""

    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
    const [filters, setFilters] = useState<FilterState>({
        collections: [],
        priceRange: [0, 2000],
        colors: []
    })
    const [sort, setSort] = useState("featured")

    // Filter Logic
    const filteredProducts = products.filter(product => {
        // Search
        if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false

        // Collections
        if (filters.collections.length > 0 && !filters.collections.includes(product.category)) return false

        // Price
        if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false

        // Colors
        if (filters.colors.length > 0 && !product.colors.some(c => filters.colors.includes(c))) return false

        return true
    })

    // Sort Logic
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sort) {
            case "price-asc": return a.price - b.price
            case "price-desc": return b.price - a.price
            case "newest": return (a.new === b.new) ? 0 : a.new ? -1 : 1
            default: return 0 // Featured default order
        }
    })

    const clearFilters = () => {
        setFilters({
            collections: [],
            priceRange: [0, 2000],
            colors: []
        })
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Collection</h1>
                    <p className="text-neutral-500">
                        {searchQuery ? `Search results for "${searchQuery}"` : "Forged for the rugged. Engineered for the elite."}
                    </p>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <Button
                        variant="outline"
                        className="md:hidden flex-1"
                        onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                    >
                        <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                    </Button>

                    <div className="relative group flex-1 md:flex-none">
                        <select
                            className="w-full md:w-48 appearance-none bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-rust-500 cursor-pointer"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="newest">Newest Arrivals</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>
                        <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 pointer-events-none" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar - Desktop */}
                <aside className="hidden md:block w-64 flex-shrink-0">
                    <FilterSidebar
                        currentFilters={filters}
                        onFilterChange={setFilters}
                        onClearFilters={clearFilters}
                    />
                </aside>

                {/* Sidebar - Mobile (Drawer ideally, but conditional render for now) */}
                {isMobileFilterOpen && (
                    <div className="md:hidden mb-8 p-6 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                        <FilterSidebar
                            currentFilters={filters}
                            onFilterChange={setFilters}
                            onClearFilters={clearFilters}
                        />
                    </div>
                )}

                {/* Product Grid */}
                <div className="flex-1">
                    <ProductGrid products={sortedProducts} />
                </div>
            </div>
        </div>
    )
}

// Suspense boundary for useSearchParams
export default function CollectionPage() {
    return (
        <Suspense fallback={<div className="min-h-screen"></div>}>
            <CollectionContent />
        </Suspense>
    )
}
