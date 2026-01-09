import React from 'react';
import { Star, Heart, ShoppingCart, Eye, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

const products = [
    {
        id: 102,
        name: "Obsidian Reserve Vodka",
        category: "Premium Vodka",
        price: "$129.00",
        rating: 4.9,
        reviews: 128,
        image: "/assets/images/product1.webp",
        details: "Triple-distilled from winter wheat."
    },
    {
        id: 116,
        name: "Gold Leaf Aged Whiskey",
        category: "Single Malt",
        price: "$249.00",
        rating: 5.0,
        reviews: 84,
        image: "/assets/images/Product2.webp",
        details: "Aged 18 years in oak barrels."
    },
    {
        id: 118,
        name: "Royal Velvet Pinot",
        category: "Fine Wine",
        price: "$89.00",
        rating: 4.8,
        reviews: 256,
        image: "/assets/images/product3.webp",
        details: "Rich notes of dark cherry."
    },
    {
        id: 117,
        name: "Celestial Craft Gin",
        category: "Botanical Gin",
        price: "$75.00",
        rating: 4.7,
        reviews: 192,
        image: "/assets/images/product4.webp",
        details: "Infused with rare himalayan herbs."
    }
];

const BestSellers: React.FC = () => {
    const { addToCart, toggleWishlist, wishlist } = useShop();

    return (
        <section className="py-20 md:py-32 bg-white dark:bg-black relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent"></div>
            <div className="absolute w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -top-20 -right-20 pointer-events-none"></div>

            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <span className="text-gold-500 font-semibold tracking-widest text-xs uppercase mb-2 block">Curated Selection</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-gray-900 dark:text-white mb-4">Best Selling <span className="italic text-gold-500">Spirits</span></h2>
                        <p className="text-gray-500 dark:text-gray-400 max-w-md font-light">
                            Explore our most coveted bottles, chosen by connoisseurs for their exceptional quality and distinct character.
                        </p>
                    </div>
                    <Link to="/products" className="hidden md:block">
                        <Button variant="outline" className="flex gap-2">
                            View All Collection <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group relative bg-gray-50 dark:bg-white/5 rounded-none overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10">

                            {/* Image Container */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-white/5">
                                <Link to={`/product/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </Link>

                                {/* Overlay & Buttons (Show on hover) */}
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

                                {/* Badge (optional, e.g. Best Seller) */}
                                {product.rating >= 4.9 && (
                                    <div className="absolute top-3 left-3 px-3 py-1 bg-gold-500 text-white text-[10px] uppercase font-bold tracking-wider">
                                        Top Rated
                                    </div>
                                )}
                            </div>

                            {/* Details Container */}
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

                <div className="mt-12 text-center md:hidden">
                    <Link to="/products">
                        <Button variant="outline" className="w-full gap-2">
                            View All Collection <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default BestSellers;
