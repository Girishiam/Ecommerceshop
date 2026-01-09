export interface Product {
    id: number;
    name: string;
    category: 'Vodka' | 'Whiskey' | 'Gin' | 'Wine' | 'Beer' | 'Rum' | 'Mixers';
    price: number;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    details: string; // Short flavor profile
    tastingNotes: string[];
    abv: string;
    volume: string;
    origin: string;
    stock: number;
    tags?: string[]; // 'Best Seller', 'New Arrival', 'Limited'
    reviewsList?: Review[];
}

export interface Review {
    id: string;
    user: string;
    rating: number;
    date: string;
    comment: string;
}

export const products: Product[] = [
    // VODKA
    {
        id: 101,
        name: "Highland Frost Vodka",
        category: "Vodka",
        price: 45.00,
        rating: 4.5,
        reviews: 42,
        image: "/assets/images/product5.webp",
        description: "Distilled five times from the finest winter wheat, Highland Frost offers an exceptionally clean finish with a hint of natural sweetness. Perfect for martinis or sipping chilled.",
        details: "Crisp, Clean, Sweet Finish",
        tastingNotes: ["Vanilla", "Pepper", "Citrus"],
        abv: "40%",
        volume: "750ml",
        origin: "Scotland",
        stock: 50,
        tags: ["Best Seller"],
        reviewsList: [
            {
                id: "r1",
                user: "James S.",
                rating: 5,
                date: "2 days ago",
                comment: "Absolutely smooth. The best vodka I've tasted in this price range."
            },
            {
                id: "r2",
                user: "Sarah K.",
                rating: 4,
                date: "1 week ago",
                comment: "Great for cocktails, slightly sharp when neat but overall excellent."
            },
            {
                id: "r3",
                user: "Michael R.",
                rating: 5,
                date: "2 weeks ago",
                comment: "Premium packaging and even better taste. Will buy again."
            }
        ]
    },
    {
        id: 102,
        name: "Obsidian Reserve Vodka",
        category: "Vodka",
        price: 129.00,
        rating: 4.9,
        reviews: 128,
        image: "/assets/images/product1.webp",
        description: "Filtered through black obsidian rock, this ultra-premium vodka is purity personified. A velvet texture that defies expectation.",
        details: "Velvet Texture, Mineral",
        tastingNotes: ["Mineral", "Grain", "Cream"],
        abv: "42%",
        volume: "750ml",
        origin: "Iceland",
        stock: 15,
        tags: ["Limited", "Best Seller"],
        reviewsList: [
            {
                id: "r4",
                user: "Elena G.",
                rating: 5,
                date: "3 days ago",
                comment: "Worth every penny. The volcanic filtration really makes a difference."
            },
            {
                id: "r5",
                user: "David B.",
                rating: 5,
                date: "1 month ago",
                comment: "A showstopper at my dinner party. The bottle is beautiful."
            }
        ]
    },
    {
        id: 115,
        name: "Glacial Pure Vodka",
        category: "Vodka",
        price: 38.00,
        rating: 4.3,
        reviews: 30,
        image: "/assets/images/product4.webp",
        description: "Made with glacial water, providing a crisp and refreshing taste that serves as the perfect base for any cocktail.",
        details: "Refreshing, Neutral",
        tastingNotes: ["Clean", "Crisp"],
        abv: "40%",
        volume: "1L",
        origin: "Norway",
        stock: 100
    },

    // WHISKEY
    {
        id: 103,
        name: "Opulant Oak Bourbon",
        category: "Whiskey",
        price: 85.00,
        rating: 4.8,
        reviews: 110,
        image: "/assets/images/product6.webp",
        description: "A bold Kentucky Straight Bourbon Whiskey, aged for 8 years in new charred oak barrels. Rich, complex, and deeply satisfying.",
        details: "Caramel, Toasted Oak",
        tastingNotes: ["Caramel", "Vanilla", "Smoke"],
        abv: "45%",
        volume: "750ml",
        origin: "USA (Kentucky)",
        stock: 40,
        tags: ["Best Seller"]
    },
    {
        id: 104,
        name: "Golden Grain Rye",
        category: "Whiskey",
        price: 62.00,
        rating: 4.7,
        reviews: 56,
        image: "/assets/images/product9.webp",
        description: "Spicy and robust, this Rye Whiskey cuts through mixers with ease but is smooth enough to enjoy neat.",
        details: "Spicy, Robust, Dry",
        tastingNotes: ["Cinnamon", "Pepper", "Apple"],
        abv: "46%",
        volume: "750ml",
        origin: "Canada",
        stock: 60
    },
    {
        id: 116,
        name: "Gold Leaf Aged Whiskey",
        category: "Whiskey",
        price: 249.00,
        rating: 5.0,
        reviews: 84,
        image: "/assets/images/Product2.webp",
        description: "Our crown jewel. A single malt aged 18 years, finished with edible gold flakes. The ultimate celebration spirit.",
        details: "Luxury, Complex, Smooth",
        tastingNotes: ["Honey", "Dried Fruit", "Oak"],
        abv: "43%",
        volume: "750ml",
        origin: "Scotland (Highlands)",
        stock: 5,
        tags: ["Limited", "Luxury"]
    },

    // GIN
    {
        id: 105,
        name: "Sapphire Coast Gin",
        category: "Gin",
        price: 55.00,
        rating: 4.6,
        reviews: 78,
        image: "/assets/images/product7.webp",
        description: "Infused with coastal botanicals including sea kelp and samphire, giving it a unique saline character balanced by bright citrus.",
        details: "Saline, Citrus, Floral",
        tastingNotes: ["Juniper", "Sea Salt", "Lemon"],
        abv: "41%",
        volume: "750ml",
        origin: "Australia",
        stock: 35,
        tags: ["New Arrival"]
    },
    {
        id: 117,
        name: "Celestial Craft Gin",
        category: "Gin",
        price: 75.00,
        rating: 4.7,
        reviews: 192,
        image: "/assets/images/product4.webp",
        description: "Distilled with rare Himalayan herbs, this gin changes color when tonic is added. A visual and gustatory spectacle.",
        details: "Floral, Color-Changing",
        tastingNotes: ["Lavender", "Elderflower", "Pine"],
        abv: "43%",
        volume: "750ml",
        origin: "Nepal",
        stock: 25,
        tags: ["Best Seller"]
    },

    // WINE
    {
        id: 106,
        name: "Crimson Estate Merlot",
        category: "Wine",
        price: 32.00,
        rating: 4.4,
        reviews: 215,
        image: "/assets/images/product8.webp",
        description: "A velvety Merlot with soft tannins and a lush fruit profile. Ideal for dinner parties or a quiet evening in.",
        details: "Plum, Velvet, Soft",
        tastingNotes: ["Plum", "Blackberry", "Cocoa"],
        abv: "13.5%",
        volume: "750ml",
        origin: "France (Bordeaux)",
        stock: 120
    },
    {
        id: 118,
        name: "Royal Velvet Pinot",
        category: "Wine",
        price: 89.00,
        rating: 4.8,
        reviews: 256,
        image: "/assets/images/product3.webp",
        description: "An elegant Pinot Noir with earthy undertones and a bright acidity. Highly acclaimed by critics.",
        details: "Earthy, Bright, Elegant",
        tastingNotes: ["Cherry", "Mushroom", "Spice"],
        abv: "13%",
        volume: "750ml",
        origin: "USA (Oregon)",
        stock: 80,
        tags: ["Best Seller"]
    },
    {
        id: 119,
        name: "Blanc de Blancs",
        category: "Wine",
        price: 450.00,
        rating: 5.0,
        reviews: 12,
        image: "/assets/images/product1.webp",
        description: "A vintage champagne of unparalleled finesse. 100% Chardonnay grapes, aged 10 years on lees.",
        details: "Brioche, Apple, Creamy",
        tastingNotes: ["Brioche", "Green Apple", "Almond"],
        abv: "12%",
        volume: "750ml",
        origin: "France (Champagne)",
        stock: 3,
        tags: ["Luxury", "Limited"]
    },

    // BEER
    {
        id: 107,
        name: "Velvet Night Stout",
        category: "Beer",
        price: 18.00,
        rating: 4.9,
        reviews: 310,
        image: "/assets/images/product10.webp",
        description: "An imperial stout brewed with espresso and dark chocolate. Viscous, rich, and warming.",
        details: "Espresso, Chocolate, Rich",
        tastingNotes: ["Coffee", "Chocolate", "Molasses"],
        abv: "11%",
        volume: "4 x 473ml",
        origin: "Ireland",
        stock: 200,
        tags: ["Best Seller"]
    },
    {
        id: 120,
        name: "Golden Haze IPA",
        category: "Beer",
        price: 16.00,
        rating: 4.5,
        reviews: 150,
        image: "/assets/images/product7.webp",
        description: "A juicy New England IPA bursting with tropical fruit aroma and low bitterness.",
        details: "Juicy, Tropical, Hazy",
        tastingNotes: ["Mango", "Pineapple", "Citrus"],
        abv: "6.5%",
        volume: "4 x 473ml",
        origin: "USA (Vermont)",
        stock: 150
    },

    // RUM
    {
        id: 108,
        name: "Amber Horizon Rum",
        category: "Rum",
        price: 48.00,
        rating: 4.5,
        reviews: 99,
        image: "/assets/images/Product2.webp",
        description: "Aged in charred oak barrels for a smokey sweetness that pairs perfectly with ginger beer.",
        details: "Smokey, Sweet, Spiced",
        tastingNotes: ["Toffee", "Banana", "Nutmeg"],
        abv: "40%",
        volume: "750ml",
        origin: "Barbados",
        stock: 60
    },

    // MIXERS
    {
        id: 109,
        name: "Crystal Peak Water",
        category: "Mixers",
        price: 12.00,
        rating: 4.9,
        reviews: 500,
        image: "/assets/images/product1.webp",
        description: "Sourced from high-altitude springs, this water has the ideal mineral content to open up fine whiskies.",
        details: "Pure, Neutral",
        tastingNotes: ["Clean"],
        abv: "0%",
        volume: "500ml",
        origin: "Switzerland",
        stock: 500
    }
];
