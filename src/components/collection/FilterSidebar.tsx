"use client"

import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

interface FilterSidebarProps {
    onFilterChange: (filters: FilterState) => void
    onClearFilters: () => void
    currentFilters: FilterState
}

export interface FilterState {
    collections: string[]
    priceRange: [number, number]
    colors: string[]
}

export function FilterSidebar({ onFilterChange, onClearFilters, currentFilters }: FilterSidebarProps) {
    // Local state handling could be added here if we wanted immediate UI feedback before "Apply", 
    // but for now we'll trigger changes directly or just use props.
    // Actually, standard e-commerce often filters immediately. Let's filter immediately.

    const toggleCollection = (collection: string) => {
        const newCollections = currentFilters.collections.includes(collection)
            ? currentFilters.collections.filter(c => c !== collection)
            : [...currentFilters.collections, collection]

        onFilterChange({ ...currentFilters, collections: newCollections })
    }

    const toggleColor = (color: string) => {
        const newColors = currentFilters.colors.includes(color)
            ? currentFilters.colors.filter(c => c !== color)
            : [...currentFilters.colors, color]

        onFilterChange({ ...currentFilters, colors: newColors })
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Filters</h2>
                <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-rust-500 hover:text-rust-600 px-0">
                    Clear All
                </Button>
            </div>

            {/* Collections */}
            <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-neutral-500">Collections</h3>
                <div className="space-y-2">
                    {['Elite Series', 'Field Series', 'Dive Series', 'Origin Series'].map((col) => (
                        <label key={col} className="flex items-center gap-3 cursor-pointer group">
                            <div className={cn(
                                "w-5 h-5 border-2 rounded-md flex items-center justify-center transition-colors",
                                currentFilters.collections.includes(col) ? "bg-rust-500 border-rust-500" : "border-neutral-300 dark:border-neutral-700 group-hover:border-rust-500"
                            )}>
                                {currentFilters.collections.includes(col) && <span className="text-white text-xs">✓</span>}
                            </div>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={currentFilters.collections.includes(col)}
                                onChange={() => toggleCollection(col)}
                            />
                            <span className={cn("text-sm transition-colors", currentFilters.collections.includes(col) ? "font-bold text-foreground" : "text-neutral-600 dark:text-neutral-400")}>
                                {col}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range (Simplified as options for now) */}
            <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-neutral-500">Price Range</h3>
                <div className="space-y-4 px-1">
                    {/* Placeholder for slider - using simple buttons for ranges */}
                    <div className="flex flex-wrap gap-2">
                        {[
                            { label: 'Under $300', range: [0, 300] },
                            { label: '$300 - $500', range: [300, 500] },
                            { label: '$500+', range: [500, 2000] }
                        ].map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => onFilterChange({ ...currentFilters, priceRange: option.range as [number, number] })}
                                className={cn(
                                    "px-3 py-1 text-xs rounded-full border transition-all",
                                    currentFilters.priceRange[0] === option.range[0] && currentFilters.priceRange[1] === option.range[1]
                                        ? "bg-rust-500 text-white border-rust-500"
                                        : "border-neutral-200 dark:border-neutral-800 hover:border-rust-500"
                                )}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Colors */}
            <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-neutral-500">Colors</h3>
                <div className="flex flex-wrap gap-3">
                    {['rust', 'charcoal', 'silver', 'copper', 'olive', 'blue'].map((color) => (
                        <button
                            key={color}
                            onClick={() => toggleColor(color)}
                            className={cn(
                                "w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center",
                                currentFilters.colors.includes(color) ? "border-rust-500 scale-110" : "border-transparent hover:scale-110"
                            )}
                            title={color}
                        >
                            <div className={cn(
                                "w-6 h-6 rounded-full border border-black/10 shadow-sm",
                                color === 'rust' && "bg-rust-500",
                                color === 'charcoal' && "bg-neutral-800",
                                color === 'silver' && "bg-gray-300",
                                color === 'copper' && "bg-amber-700",
                                color === 'olive' && "bg-olive-700", // Need to define olive or use hex. Trying standard tailwind colors or approximations.
                                color === 'blue' && "bg-blue-900"
                            )}
                                style={{ backgroundColor: color === 'olive' ? '#556b2f' : undefined }} // Fallback for custom
                            />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
