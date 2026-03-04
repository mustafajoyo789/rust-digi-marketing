import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const collections = [
    { name: "Core Collection", image: "/images/col-core.jpg", color: "bg-neutral-800" },
    { name: "Elite Series", image: "/images/col-elite.jpg", color: "bg-rust-900" },
    { name: "Sport Edition", image: "/images/col-sport.jpg", color: "bg-neutral-700" },
    { name: "Limited Edition", image: "/images/col-limited.jpg", color: "bg-copper-900" },
]

export function CollectionGrid() {
    return (
        <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
            <div className="container mx-auto px-4 md:px-6 mb-12">
                <h2 className="text-3xl font-bold mb-4">Curated Collections</h2>
            </div>
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {collections.map((collection, index) => (
                        <Link
                            key={index}
                            href={`/collection/${collection.name.toLowerCase().replace(" ", "-")}`}
                            className="group relative aspect-[16/9] overflow-hidden rounded-2xl"
                        >
                            <div
                                className={`absolute inset-0 ${collection.color} transition-transform duration-500 group-hover:scale-105 flex items-center justify-center`}
                                style={{ backgroundImage: `url(${collection.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            >
                                <span className="text-white/20 text-4xl font-bold uppercase tracking-widest hidden">Image Placeholder</span>
                            </div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{collection.name}</h3>
                                        <span className="text-sm font-medium text-white/80 border-b border-white/40 pb-1 group-hover:border-white transition-colors">
                                            Shop Now
                                        </span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-rust-500 transition-colors">
                                        <ArrowUpRight className="h-5 w-5 text-white" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
