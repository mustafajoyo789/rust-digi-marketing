"use client"

import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback } from "react"
import { Button } from "@/components/ui/Button"
import { ProductCard } from "@/components/product/ProductCard"

const PRODUCTS = [
    { id: "1", name: "RUST Elite Chrono", price: 499, category: "Elite Series", image: "/images/watch-1.webp" },
    { id: "2", name: "RUST Core Diver", price: 349, category: "Core Collection", image: "/images/watch-2.png" },
    { id: "3", name: "RUST Sport Tactix", price: 299, category: "Sport Edition", image: "/images/watch-3.webp" },
    { id: "4", name: "RUST Heritage Gold", price: 699, category: "Limited Edition", image: "/images/watch-4.jpg" },
    { id: "5", name: "RUST Stealth Ops", price: 449, category: "Elite Series", image: "/images/watch-5.webp" },
]

export function ProductShowcase() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true })

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev()
    }, [emblaApi])

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext()
    }, [emblaApi])

    return (
        <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-4xl font-bold mb-4 text-neutral-900 dark:text-white">Featured Timepieces</h2>
                        <p className="text-neutral-500 dark:text-neutral-400 max-w-md">
                            Discover our signature collections, where rugged durability meets sophisticated design.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={scrollPrev} className="rounded-full">
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={scrollNext} className="rounded-full">
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex gap-6">
                        {PRODUCTS.map((product) => (
                            <div key={product.id} className="flex-[0_0_280px] md:flex-[0_0_350px] min-w-0">
                                <ProductCard {...product} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
