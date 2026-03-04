"use client"

import * as React from "react"
import Link from "next/link"
import { ShoppingBag, Search, User, Heart, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"
import { motion, AnimatePresence } from "framer-motion"
import { useCartStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export function Header() {
    const router = useRouter()
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
    const [isSearchOpen, setIsSearchOpen] = React.useState(false)
    const [searchQuery, setSearchQuery] = React.useState("")
    const searchInputRef = React.useRef<HTMLInputElement>(null)
    const { toggleCart, items } = useCartStore()

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            router.push(`/collection?search=${encodeURIComponent(searchQuery)}`)
            setIsSearchOpen(false)
            setSearchQuery("")
        }
    }

    React.useEffect(() => {
        if (isSearchOpen) {
            setTimeout(() => searchInputRef.current?.focus(), 100)
        }
    }, [isSearchOpen])

    const navLinks = [
        { name: "Collection", href: "/collection" },
        { name: "Technology", href: "/technology" },
        { name: "About", href: "/about" },
        { name: "Support", href: "/support" },
        { name: "Blog", href: "/blog" },
    ]

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border py-4 text-foreground" : "bg-transparent py-6 text-white"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2 z-20">
                    <span className="text-gradient-earth">RUST</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className={cn(
                    "hidden md:flex items-center gap-8 transition-opacity duration-200 z-20",
                    isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100"
                )}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium hover:text-rust-500 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Search Bar Overlay */}
                <div className={cn(
                    "absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-md transition-all duration-300 z-10",
                    isSearchOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                )}>
                    <form onSubmit={handleSearch} className="w-full max-w-2xl px-4 flex items-center gap-4">
                        <Search className="h-5 w-5 text-neutral-500" />
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Search collections, accessories..."
                            className="flex-1 bg-transparent border-none text-xl placeholder:text-neutral-400 focus:outline-none focus:ring-0"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Button type="button" variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}>
                            <X className="h-5 w-5" />
                        </Button>
                    </form>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4 z-20">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="hidden md:flex"
                        onClick={() => setIsSearchOpen(!isSearchOpen)}
                    >
                        <Search className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hidden md:flex">
                        <User className="h-5 w-5" />
                    </Button>
                    <Link href="/wishlist">
                        <Button variant="ghost" size="icon" className="hidden md:flex">
                            <Heart className="h-5 w-5" />
                        </Button>
                    </Link>
                    <Button variant="ghost" size="icon" className="relative" onClick={toggleCart}>
                        <ShoppingBag className="h-5 w-5" />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 h-4 w-4 bg-rust-500 text-white text-[10px] flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </Button>

                    {/* Mobile Menu Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border"
                    >
                        <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium py-2 hover:text-rust-500 transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex gap-4 py-4 border-t border-border mt-2">
                                <Button variant="ghost" size="sm" className="justify-start px-0">
                                    <Search className="h-5 w-5 mr-2" /> Search
                                </Button>
                                <Button variant="ghost" size="sm" className="justify-start px-0">
                                    <User className="h-5 w-5 mr-2" /> Account
                                </Button>
                                <Link href="/wishlist">
                                    <Button variant="ghost" size="sm" className="justify-start px-0">
                                        <Heart className="h-5 w-5 mr-2" /> Wishlist
                                    </Button>
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
