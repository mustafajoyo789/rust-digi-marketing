import { Button } from "@/components/ui/Button"

export function Newsletter() {
    return (
        <section className="py-24 bg-rust-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/textures/rust-texture-dark.jpg')] bg-cover bg-center mix-blend-multiply opacity-50" />
            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <h2 className="text-4xl font-bold mb-4">Join the RUST Movement</h2>
                <p className="text-white/80 max-w-xl mx-auto mb-8">
                    Subscribe for exclusive access to limited edition drops, behind-the-scenes content, and 10% off your first order.
                </p>
                <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors"
                    />
                    <Button variant="default" size="lg" className="rounded-full bg-white text-rust-600 hover:bg-neutral-100">
                        Subscribe
                    </Button>
                </form>
            </div>
        </section>
    )
}
