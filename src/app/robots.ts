import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/checkout', '/checkout/*'], // Don't crawl checkout
        },
        sitemap: 'https://rust-smartwatch.com/sitemap.xml', // Replace with actual domain
    }
}
