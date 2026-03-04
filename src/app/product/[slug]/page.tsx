import { ProductGallery } from "@/components/product/ProductGallery"
import { ProductInfo } from "@/components/product/ProductInfo"
import { ProductDetails } from "@/components/product/ProductDetails"
import { ProductShowcase } from "@/components/home/ProductShowcase" // Reusing showcase as upsell

export default function ProductPage({ params }: { params: { slug: string } }) {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
                <ProductGallery images={['/images/watch-1.jpg', '/images/watch-1-side.jpg', '/images/watch-1-wrist.jpg', '/images/watch-1-box.jpg']} />
                <ProductInfo />
            </div>

            <ProductDetails />

            <div className="mt-24">
                <h2 className="text-3xl font-bold mb-12 text-center">You May Also Like</h2>
                <ProductShowcase />
            </div>
        </div>
    )
}
