import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://rust-smartwatch.com' // Replace with actual domain

    // Static routes
    const routes = [
        '',
        '/about',
        '/collection',
        '/technology',
        '/support',
        '/blog',
        '/wishlist',
        '/checkout',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    // Dynamic routes (e.g. products, blog posts) would be fetched from CMS/DB here
    // For now, we'll manually add a few key product pages as examples
    const products = [
        '/product/1',
        '/product/2',
        '/product/3',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
    }))

    return [...routes, ...products]
}
