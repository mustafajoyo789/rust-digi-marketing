export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    features: string[];
    colors: string[];
    images: string[];
    image: string; // main image
    specs: {
        case: string;
        battery: string;
        waterRes: string;
        connectivity: string;
    };
    new: boolean;
    rating: number;
    reviews: number;
}

export const products: Product[] = [
    {
        id: "1",
        name: "RUST Elite Chrono",
        price: 499.00,
        category: "Elite Series",
        description: "The pinnacle of industrial design. Forged from Grade 5 Titanium.",
        features: ["Always-on Display", "SpO2 Monitoring", "Stress Tracking", "Sapphire Crystal"],
        colors: ["rust", "charcoal", "copper"],
        images: ["/images/watch-1.webp", "/images/watch-2.png", "/images/watch-3.webp", "/images/watch-4.jpg"],
        image: "/images/watch-1.webp",
        specs: {
            case: "Titanium Grade 5",
            battery: "14 Days",
            waterRes: "10 ATM",
            connectivity: "BT 5.3, GPS, NFC"
        },
        new: true,
        rating: 4.9,
        reviews: 128
    },
    {
        id: "2",
        name: "RUST Operator",
        price: 349.00,
        category: "Field Series",
        description: "Built for tactical operations. Robust and reliable.",
        features: ["Dual-band GPS", "Tactical Mode", "Stealth Mode", "Night Vision Compatible"],
        colors: ["charcoal", "olive"],
        images: ["/images/watch-2.png", "/images/watch-1.webp"],
        image: "/images/watch-2.png",
        specs: {
            case: "Reinforced Polymer",
            battery: "21 Days",
            waterRes: "10 ATM",
            connectivity: "BT 5.0, GPS"
        },
        new: false,
        rating: 4.7,
        reviews: 85
    },
    {
        id: "3",
        name: "RUST Diver Pro",
        price: 599.00,
        category: "Dive Series",
        description: "Professional dive computer in a smartwatch form factor.",
        features: ["Dive Computer", "Depth Gauge", "Nitrox Compatible", "Sapphire Crystal"],
        colors: ["silver", "blue"],
        images: ["/images/watch-3.webp", "/images/watch-4.jpg"],
        image: "/images/watch-3.webp",
        specs: {
            case: "Stainless Steel 316L",
            battery: "7 Days (Dive Mode)",
            waterRes: "20 ATM",
            connectivity: "BT 5.3, GPS"
        },
        new: true,
        rating: 5.0,
        reviews: 42
    },
    {
        id: "4",
        name: "RUST Origin",
        price: 299.00,
        category: "Origin Series",
        description: "The essential RUST experience. Minimalist and durable.",
        features: ["Heart Rate", "Sleep Tracking", "Notifications", "Gorilla Glass"],
        colors: ["rust", "charcoal"],
        images: ["/images/watch-4.jpg", "/images/watch-5.webp"],
        image: "/images/watch-4.jpg",
        specs: {
            case: "Anodized Aluminum",
            battery: "10 Days",
            waterRes: "5 ATM",
            connectivity: "BT 5.0"
        },
        new: false,
        rating: 4.5,
        reviews: 210
    },
    {
        id: "5",
        name: "RUST Stealth Ops",
        price: 449.00,
        category: "Elite Series",
        description: "Blacked-out aesthetics for covert operations.",
        features: ["Stealth Mode", "Night Vision", "Ballistics Calculator", "Solar Charging"],
        colors: ["charcoal"],
        images: ["/images/watch-5.webp", "/images/watch-2.png"],
        image: "/images/watch-5.webp",
        specs: {
            case: "DLC Coated Titanium",
            battery: "Unlimited (Solar)",
            waterRes: "10 ATM",
            connectivity: "BT 5.3, GPS"
        },
        new: true,
        rating: 4.8,
        reviews: 56
    }
]
