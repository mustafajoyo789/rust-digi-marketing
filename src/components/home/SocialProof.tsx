import { Star } from "lucide-react"

const testimonials = [
    {
        name: "Alex M.",
        role: "Architect",
        content: "The aesthetic is unmatched. It feels substantial on the wrist and the battery life is exactly as advertised. Finally, a smartwatch that doesn't look like a toy.",
        rating: 5
    },
    {
        name: "Sarah K.",
        role: "Triathlete",
        content: "I've put this watch through hell—mud, saltwater, impact—and it hasn't scratched once. The GPS tracking is spot on.",
        rating: 5
    },
    {
        name: "James D.",
        role: "Designer",
        content: "As a designer, I appreciate the details. The typography, the UI, the material finish. RUST nailed the industrial elegance vibe.",
        rating: 5
    }
]

export function SocialProof() {
    return (
        <section className="py-24 bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl font-bold text-center mb-16">Community Feedback</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-2xl">
                            <div className="flex gap-1 text-rust-500 mb-4">
                                {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                            </div>
                            <p className="text-neutral-600 dark:text-neutral-300 mb-6 italic">&quot;{t.content}&quot;</p>
                            <div>
                                <p className="font-bold text-neutral-900 dark:text-white">{t.name}</p>
                                <p className="text-sm text-neutral-500">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
