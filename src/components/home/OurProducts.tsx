import React from 'react';
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

// Mock Data - using available images product1 to product10
const allProducts = [
    {
        id: 101,
        name: "Highland Frost Vodka",
        category: "Vodka",
        price: "$45.00",
        rating: 4.5,
        reviews: 42,
        image: "/assets/images/product5.webp",
        details: "Crisp and clean finish."
    },
    {
        id: 103, // Corrected from 102
        name: "Opulant Oak Bourbon",
        category: "Whiskey",
        price: "$85.00",
        rating: 4.8,
        reviews: 110,
        image: "/assets/images/product6.webp",
        details: "Caramel and vanilla notes."
    },
    {
        id: 105, // Corrected from 103
        name: "Sapphire Coast Gin",
        category: "Gin",
        price: "$55.00",
        rating: 4.6,
        reviews: 78,
        image: "/assets/images/product7.webp",
        details: "Infused with coastal botanicals."
    },
    {
        id: 106, // Corrected from 104
        name: "Crimson Estate Merlot",
        category: "Wine",
        price: "$32.00",
        rating: 4.4,
        reviews: 215,
        image: "/assets/images/product8.webp",
        details: "Smooth, fruity full body."
    },
    {
        id: 104, // Corrected from 105
        name: "Golden Grain Rye",
        category: "Whiskey",
        price: "$62.00",
        rating: 4.7,
        reviews: 56,
        image: "/assets/images/product9.webp",
        details: "Spicy and robust flavor."
    },
    {
        id: 107, // Corrected from 106
        name: "Velvet Night Stout",
        category: "Beer",
        price: "$18.00",
        rating: 4.9,
        reviews: 310,
        image: "/assets/images/product10.webp",
        details: "Dark, creamy and rich."
    },
    {
        id: 109, // Corrected from 107
        name: "Crystal Peak Water",
        category: "Mixers",
        price: "$12.00",
        rating: 4.9,
        reviews: 500,
        image: "/assets/images/product1.webp",
        details: "Purest spring water for mixing."
    },
    {
        id: 108,
        name: "Amber Horizon Rum",
        category: "Rum",
        price: "$48.00",
        rating: 4.5,
        reviews: 99,
        image: "/assets/images/Product2.webp",
        details: "Aged in charred oak barrels."
    }
];

const OurProducts: React.FC = () => {
    const { addToCart, toggleWishlist, wishlist } = useShop();

    return (
        <section className="py-20 md:py-32 bg-gray-50 dark:bg-black/90 relative overflow-hidden">

            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-gold-500 font-semibold tracking-widest text-xs uppercase mb-3 block">Full Catalogue</span>
                    <h2 className="font-serif text-4xl md:text-5xl text-gray-900 dark:text-white mb-6">Discover Our <span className="italic text-gold-500">Collection</span></h2>
                    <p className="text-gray-500 dark:text-gray-400 font-light text-lg">
                        From rare vintages to modern classics, find the perfect bottle for every occasion.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {allProducts.map((product) => (
                        <div key={product.id} className="group relative bg-white dark:bg-white/5 rounded-none overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10">

                            {/* Image Container - Matching BestSellers Aspect Ratio [3/4] */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-white/5">
                                <Link to={`/product/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </Link>

                                {/* Overlay & Buttons (Show on hover) - Matching BestSellers */}
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 p-6">
                                    <Button
                                        onClick={() => addToCart(product.id, 1)}
                                        className="w-full gap-2 bg-white text-black hover:bg-gold-400 border-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                                    >
                                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                                    </Button>
                                    <Link to={`/product/${product.id}`} className="w-full">
                                        <Button variant="outline" className="w-full gap-2 text-white border-white hover:bg-white hover:text-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                                            <Eye className="w-4 h-4" /> View Details
                                        </Button>
                                    </Link>
                                </div>

                                {/* Favorite Icon (Top Right) */}
                                <button
                                    onClick={() => toggleWishlist(product.id)}
                                    className={`absolute top-3 right-3 p-2 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-red-500 hover:text-white transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0 ${wishlist.includes(product.id) ? 'bg-red-500 text-white opacity-100 translate-y-0' : ''}`}
                                >
                                    <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                                </button>
                            </div>

                            {/* Details Container - Matching BestSellers */}
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-2">
                                    <p className="text-xs text-gold-500 uppercase tracking-wider font-medium">{product.category}</p>
                                    <div className="flex items-center gap-1 text-yellow-400">
                                        <Star className="w-3 h-3 fill-current" />
                                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{product.rating}</span>
                                    </div>
                                </div>
                                <Link to={`/product/${product.id}`}>
                                    <h3 className="font-serif text-xl text-gray-900 dark:text-white mb-2 group-hover:text-gold-500 transition-colors">{product.name}</h3>
                                </Link>
                                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 font-light">{product.details}</p>
                                <div className="flex items-center justify-between border-t border-gray-200 dark:border-white/10 pt-4">
                                    <span className="font-serif text-lg font-medium text-gray-900 dark:text-white">{product.price}</span>
                                    <span className="text-xs text-gray-400">({product.reviews} Reviews)</span>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/* See All Button */}
                <div className="mt-16 text-center">
                    <Link to="/products">
                        <Button size="lg" variant="outline" className="px-12 border-gold-500 text-gold-600 hover:bg-black hover:text-white dark:text-gold-400 dark:border-gold-400 dark:hover:bg-white dark:hover:text-black transition-all shadow-lg hover:shadow-xl">
                            View All Products
                        </Button>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default OurProducts;
