/* ═══════════════════════════════════════════════
   ISHA — Product & Collection Data
   Mock data for the entire storefront
   ═══════════════════════════════════════════════ */

export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    fabric: string;
    fabricDetails: string;
    careInstructions: string;
    category: string;
    season: string;
    colors: string[];
    sizes: string[];
    images: string[];
    badge?: string;
    isBestSeller?: boolean;
}

export interface Collection {
    id: string;
    name: string;
    description: string;
    image: string;
    season: string;
    slug: string;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
}

export const categories: Category[] = [
    { id: "1", name: "Tops", slug: "tops" },
    { id: "2", name: "Bottoms", slug: "bottoms" },
    { id: "3", name: "Outerwear", slug: "outerwear" },
    { id: "4", name: "Dresses", slug: "dresses" },
    { id: "5", name: "Accessories", slug: "accessories" },
];

export const collections: Collection[] = [
    {
        id: "1",
        name: "Summer Linen & Hemp",
        description: "Breathable, lightweight pieces crafted from nature's finest summer fibers.",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
        season: "Summer",
        slug: "summer-linen-hemp",
    },
    {
        id: "2",
        name: "Winter Wool & Cotton",
        description: "Warm, luxurious layers woven from the softest natural wool and organic cotton.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
        season: "Winter",
        slug: "winter-wool-cotton",
    },
    {
        id: "3",
        name: "The Hemp Edit",
        description: "Earth's strongest fiber, reimagined for modern luxury fashion.",
        image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
        season: "All-Season",
        slug: "the-hemp-edit",
    },
    {
        id: "4",
        name: "Merino Wool Collection",
        description: "Ultra-fine merino wool pieces that move with you, regulate your temperature, and define effortless style.",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
        season: "Winter",
        slug: "merino-wool-collection",
    },
    {
        id: "5",
        name: "All-Season Essentials",
        description: "Timeless pieces that transcend seasons — your capsule wardrobe, perfected.",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
        season: "All-Season",
        slug: "all-season-essentials",
    },
];

export const products: Product[] = [
    {
        id: "1",
        name: "Organic Cotton Oversized Tee",
        price: 89,
        description: "Our signature oversized tee, crafted from 100% GOTS-certified organic cotton. The relaxed silhouette drapes effortlessly, while the brushed interior feels impossibly soft against your skin. A wardrobe essential that gets better with every wash.",
        fabric: "Organic Cotton",
        fabricDetails: "100% GOTS-certified organic cotton, 180gsm jersey knit. Grown without pesticides or synthetic fertilizers. Naturally hypoallergenic and breathable.",
        careInstructions: "Machine wash cold with like colors. Tumble dry low. Do not bleach. Iron on low heat if desired.",
        category: "tops",
        season: "All-Season",
        colors: ["Cream", "Sage", "Charcoal", "Navy"],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
        ],
        badge: "Best Seller",
        isBestSeller: true,
    },
    {
        id: "2",
        name: "Hemp Linen Relaxed Trousers",
        price: 145,
        description: "These relaxed-fit trousers blend hemp and linen for the ultimate in breathable summer comfort. The natural drape creates an effortlessly elegant silhouette that takes you from beach to bistro. Naturally antimicrobial — they stay fresher, longer.",
        fabric: "Hemp & Linen",
        fabricDetails: "55% organic hemp, 45% European linen. Naturally antimicrobial, UV-resistant, and requires 50% less water than conventional cotton to produce.",
        careInstructions: "Machine wash cold, gentle cycle. Hang dry for best results. Iron while slightly damp. Gets softer with every wash.",
        category: "bottoms",
        season: "Summer",
        colors: ["Natural", "Sand", "Olive"],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
            "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
        ],
        isBestSeller: true,
    },
    {
        id: "3",
        name: "Merino Wool Quarter-Zip",
        price: 195,
        originalPrice: 240,
        description: "Crafted from ultra-fine 18.5-micron merino wool, this quarter-zip regulates your body temperature in any climate. It's naturally moisture-wicking, odor-resistant, and incredibly soft — the antithesis of everything synthetic.",
        fabric: "Merino Wool",
        fabricDetails: "100% extra-fine 18.5-micron merino wool from certified ethical farms in New Zealand. Mulesing-free, biodegradable, and thermoregulating.",
        careInstructions: "Hand wash cold or machine wash on wool cycle. Lay flat to dry. Do not tumble dry. Store folded, not hung.",
        category: "tops",
        season: "Winter",
        colors: ["Deep Navy", "Charcoal", "Forest Green"],
        sizes: ["S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
            "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80",
        ],
        badge: "Sale",
        isBestSeller: true,
    },
    {
        id: "4",
        name: "Organic Cotton Wrap Dress",
        price: 175,
        description: "A timeless wrap dress in the softest organic cotton sateen. The adjustable tie waist flatters every figure, while the mid-weight fabric offers beautiful drape and movement. Pair with our hemp accessories for a complete natural look.",
        fabric: "Organic Cotton",
        fabricDetails: "100% organic cotton sateen, 220gsm. Silky smooth hand-feel with a subtle sheen. OEKO-TEX certified — free from harmful chemicals.",
        careInstructions: "Machine wash cold, gentle cycle. Hang dry or tumble dry low. Iron on medium heat. Can be dry cleaned.",
        category: "dresses",
        season: "All-Season",
        colors: ["Terracotta", "Cream", "Black"],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
        ],
    },
    {
        id: "5",
        name: "Wool-Cashmere Overcoat",
        price: 395,
        description: "The pinnacle of natural luxury. This unstructured overcoat blends premium wool with cashmere for extraordinary softness and warmth without bulk. The minimalist design lets the material speak for itself — and it speaks volumes.",
        fabric: "Wool & Cashmere",
        fabricDetails: "80% virgin wool, 20% cashmere. Double-faced construction eliminates the need for synthetic linings. Fully biodegradable at end of life.",
        careInstructions: "Dry clean only. Store in a breathable garment bag with cedar blocks. Brush with a soft garment brush after wearing.",
        category: "outerwear",
        season: "Winter",
        colors: ["Camel", "Charcoal", "Navy"],
        sizes: ["S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
            "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80",
        ],
        badge: "Premium",
    },
    {
        id: "6",
        name: "Hemp Canvas Tote",
        price: 65,
        description: "A rugged yet refined tote crafted from heavy-duty hemp canvas. Naturally stronger than cotton canvas and gets more beautiful with age. Features reinforced handles and an interior pocket — the only bag you'll ever need.",
        fabric: "Hemp",
        fabricDetails: "100% organic hemp canvas, 14oz weight. Hemp requires no pesticides, 1/4 the water of cotton, and produces 2x the fiber per acre. This bag will outlast you.",
        careInstructions: "Spot clean or hand wash. Air dry. Hemp naturally resists mold and mildew. Will develop a beautiful patina over time.",
        category: "accessories",
        season: "All-Season",
        colors: ["Natural", "Sage"],
        sizes: ["One Size"],
        images: [
            "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80",
        ],
        isBestSeller: true,
    },
    {
        id: "7",
        name: "Linen Button-Down Shirt",
        price: 125,
        description: "Pure European linen, stone-washed for an impossibly soft hand-feel from day one. The relaxed cut and natural texture make this the quintessential warm-weather shirt. Breathability no synthetic can replicate.",
        fabric: "Linen",
        fabricDetails: "100% European flax linen, stone-washed. Linen is 2-3x stronger than cotton, highly absorbent, and naturally thermoregulating. Made in Portugal.",
        careInstructions: "Machine wash cold. Can tumble dry low or air dry. Embrace the natural wrinkle — it's the signature of real linen. Iron on high if desired.",
        category: "tops",
        season: "Summer",
        colors: ["White", "Sky Blue", "Sand"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
            "https://images.unsplash.com/photo-1598033129183-c4f50c736b10?w=600&q=80",
        ],
    },
    {
        id: "8",
        name: "Organic Cotton Hoodie",
        price: 120,
        description: "Heavyweight organic cotton fleece, brushed on the inside for cloud-like softness. No synthetic fleece shedding microplastics with every wash — just pure, natural comfort that's kind to your skin and the planet.",
        fabric: "Organic Cotton",
        fabricDetails: "100% organic cotton french terry, 380gsm. Brushed interior for softness. Pre-shrunk and garment-dyed for rich, lasting color without synthetic dyes.",
        careInstructions: "Machine wash cold, inside out. Tumble dry low. Do not iron decoration. Color may deepen slightly over time — this is natural.",
        category: "tops",
        season: "All-Season",
        colors: ["Sage", "Oatmeal", "Charcoal", "Dusty Rose"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
            "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
        ],
        isBestSeller: true,
    },
];

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
    return products.filter((p) => p.category === category);
}

export function getProductsBySeason(season: string): Product[] {
    return products.filter((p) => p.season === season || p.season === "All-Season");
}

export function getProductsByFabric(fabric: string): Product[] {
    return products.filter((p) => p.fabric.toLowerCase().includes(fabric.toLowerCase()));
}

export function getBestSellers(): Product[] {
    return products.filter((p) => p.isBestSeller);
}
