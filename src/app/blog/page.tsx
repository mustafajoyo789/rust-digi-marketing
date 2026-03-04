import Link from "next/link"

const posts = [
    {
        slug: "designing-for-decay",
        title: "Designing for Decay: The Philosophy Behind RUST",
        excerpt: "Why we chose to embrace the natural aging process of materials instead of fighting it.",
        date: "Oct 12, 2023",
        readTime: "5 min read",
        image: "/textures/rust-1.jpg"
    },
    {
        slug: "titanium-vs-steel",
        title: "Titanium vs Stainless Steel: Which is Right for You?",
        excerpt: "A deep dive into the metallurgy of our two most popular case materials.",
        date: "Sep 28, 2023",
        readTime: "8 min read",
        image: "/images/watch-2.png"
    },
    {
        slug: "himalaya-expedition",
        title: "Field Test: 14 Days in the Himalayas",
        excerpt: "We sent our prototype to Base Camp. Here&apos;s what happened.",
        date: "Aug 15, 2023",
        readTime: "12 min read",
        image: "/images/watch-5.webp"
    }
]

export default function BlogPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-24">
            <h1 className="text-4xl font-bold mb-12 text-center text-gradient-earth">The Journal</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group cursor-pointer">
                        <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl overflow-hidden mb-4 relative">
                            {/* Image Placeholder */}
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                style={{ backgroundImage: `url(${post.image})` }}
                            />
                            <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors" />
                        </div>
                        <div className="flex items-center gap-4 text-xs text-neutral-500 mb-3">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                        <h2 className="text-xl font-bold mb-2 group-hover:text-gradient-earth transition-colors">
                            {post.title}
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-400 line-clamp-3">
                            {post.excerpt}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
