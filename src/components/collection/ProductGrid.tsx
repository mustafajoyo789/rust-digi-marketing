"use client"

import { ProductCard } from "@/components/product/ProductCard"
import { Product } from "@/lib/products"

interface ProductGridProps {
    products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-neutral-500">Try adjusting your filters or search terms.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    category={product.category}
                />
            ))}
        </div>
    )
}
