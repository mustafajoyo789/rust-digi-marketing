import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function Footer() {
    return (
        <footer className="bg-neutral-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 mb-6">
                            <span className="text-gradient-earth">RUST</span>
                        </Link>
                        <p className="text-neutral-400 mb-6 max-w-sm">
                            Forging the future of timekeeping with industrial precision and advanced technology.
                            Designed for those who appreciate the beauty in resilience.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" aria-label="Instagram" className="p-2 bg-white/5 rounded-full hover:bg-rust-500 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" aria-label="Facebook" className="p-2 bg-white/5 rounded-full hover:bg-rust-500 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" aria-label="Twitter" className="p-2 bg-white/5 rounded-full hover:bg-rust-500 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" aria-label="LinkedIn" className="p-2 bg-white/5 rounded-full hover:bg-rust-500 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Shop Column */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Shop</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li><Link href="/collection" className="hover:text-rust-500 transition-colors">All Products</Link></li>
                            <li><Link href="/collection/elite" className="hover:text-rust-500 transition-colors">Elite Series</Link></li>
                            <li><Link href="/collection/core" className="hover:text-rust-500 transition-colors">Core Collection</Link></li>
                            <li><Link href="/accessories" className="hover:text-rust-500 transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li><Link href="/support" className="hover:text-rust-500 transition-colors">Help Center</Link></li>
                            <li><Link href="/shipping" className="hover:text-rust-500 transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/warranty" className="hover:text-rust-500 transition-colors">Warranty</Link></li>
                            <li><Link href="/contact" className="hover:text-rust-500 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
                        <p className="text-neutral-400 mb-4">Subscribe for exclusive offers and new releases.</p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-md focus:outline-none focus:border-rust-500 transition-colors text-white"
                            />
                            <Button variant="rust" className="w-full">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-500 text-sm">© 2024 RUST Smartwatches. All rights reserved.</p>
                    <div className="flex gap-6 text-neutral-500 text-sm">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
