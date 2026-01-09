import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products, type Product } from '../data/products';
import { Button } from '../components/ui/Button';
import { Filter, Search, ChevronDown, Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';
import Newsletter from '../components/home/Newsletter';
import ReviewsSnippet from '../components/home/Reviews';

const categories = ['All', 'Vodka', 'Whiskey', 'Gin', 'Wine', 'Beer', 'Rum', 'Mixers'];
const sortOptions = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Top Rated'];

const Products: React.FC = () => {
    const { category: paramCategory } = useParams<{ category?: string }>();
    const navigate = useNavigate();


    // State
    const [activeCategory, setActiveCategory] = useState(paramCategory || 'All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('Newest');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
    const [showFilters, setShowFilters] = useState(false);

    // Sync param with state
    useEffect(() => {
        if (paramCategory) {
            setActiveCategory(paramCategory.charAt(0).toUpperCase() + paramCategory.slice(1));
        } else {
            setActiveCategory('All');
        }
    }, [paramCategory]);

    // Filtering Logic
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.details.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

            return matchesCategory && matchesSearch && matchesPrice;
        }).sort((a, b) => {
            if (sortBy === 'Price: Low to High') return a.price - b.price;
            if (sortBy === 'Price: High to Low') return b.price - a.price;
            if (sortBy === 'Top Rated') return b.rating - a.rating;
            return b.id - a.id; // Newest (by ID)
        });
    }, [activeCategory, searchQuery, priceRange, sortBy]);

    const handleCategoryClick = (cat: string) => {
        setActiveCategory(cat);
        if (cat === 'All') navigate('/products');
        else navigate(`/products/${cat.toLowerCase()}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
            <div className="container max-w-7xl mx-auto px-6">

                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-serif text-gray-900 dark:text-white mb-4">
                            Our <span className="text-gold-500 italic">Collection</span>
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 max-w-lg">
                            Curated spirits for the discerning palate. Filter by category, price, or flavor profile to find your perfect match.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full md:w-auto min-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search bottles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 rounded-full py-3 pl-12 pr-6 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors shadow-sm"
                        />
                    </div>
                </div>

                {/* Filters Row */}
                <div className="sticky top-24 z-30 bg-gray-50/95 dark:bg-black/95 backdrop-blur-xl py-4 mb-8 -mx-6 px-6 border-y border-gray-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">

                    {/* Categories (Desktop) */}
                    <div className="hidden md:flex items-center gap-2 overflow-x-auto no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleCategoryClick(cat)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                                    activeCategory === cat
                                        ? "bg-gold-500 border-gold-500 text-black shadow-lg shadow-gold-500/20"
                                        : "bg-transparent border-transparent text-gray-500 hover:bg-gray-200 dark:hover:bg-white/10 dark:text-gray-400 hover:text-black dark:hover:text-white"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Category Dropdown */}
                    <div className="md:hidden w-full sm:w-auto">
                        <select
                            value={activeCategory}
                            onChange={(e) => handleCategoryClick(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 rounded-lg py-2 px-4 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    {/* Sort & Filter Toggle */}
                    <div className="flex items-center gap-4 ml-auto">
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                {sortBy} <ChevronDown className="w-4 h-4" />
                            </button>
                            {/* Sort Dropdown */}
                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 rounded-xl shadow-2xl py-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                                {sortOptions.map(option => (
                                    <button
                                        key={option}
                                        onClick={() => setSortBy(option)}
                                        className="w-full text-left px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-black dark:hover:text-white"
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={cn(
                                "p-2 rounded-lg border transition-colors",
                                showFilters ? "bg-black text-white border-black dark:bg-white dark:text-black" : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-gold-500 hover:text-gold-500"
                            )}
                        >
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Expanded Filters Panel */}
                <div className={cn(
                    "overflow-hidden transition-all duration-500 ease-in-out mb-8",
                    showFilters ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                )}>
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-white/10">
                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 block">Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
                        <input
                            type="range"
                            min="0"
                            max="500"
                            step="10"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold-500"
                        />
                    </div>
                </div>

                {/* Products Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-gray-500 dark:text-gray-400 text-lg">No products found matching your criteria.</p>
                        <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); setPriceRange([0, 500]) }} className="text-gold-500 hover:underline mt-2">Clear Filters</button>
                    </div>
                )}

                {/* Pagination (Mock) */}
                {filteredProducts.length > 0 && (
                    <div className="mt-16 flex justify-center gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:border-gold-500 hover:text-gold-500 transition-colors">1</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:border-gold-500 hover:text-gold-500 transition-colors">2</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:border-gold-500 hover:text-gold-500 transition-colors">3</button>
                    </div>
                )}

            </div>

            {/* Reviews Snippet */}
            <div className="mt-32">
                <ReviewsSnippet />
            </div>

            {/* Newsletter */}
            <Newsletter />
        </div >
    );
};

const ProductCard = ({ product }: { product: Product }) => {
    const { addToCart, addToWishlist } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="group relative bg-white dark:bg-white/5 rounded-none overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10">
            {/* Image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-white/5 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 p-6" onClick={(e) => e.stopPropagation()}>
                    <Button onClick={addToCart} className="w-full gap-2 bg-white text-black hover:bg-gold-400 border-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </Button>
                    <Button onClick={() => navigate(`/product/${product.id}`)} variant="outline" className="w-full gap-2 text-white border-white hover:bg-white hover:text-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                        <Eye className="w-4 h-4" /> View Details
                    </Button>
                </div>

                {/* Wishlist */}
                <button onClick={(e) => { e.stopPropagation(); addToWishlist(); }} className="absolute top-3 right-3 p-2 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-red-500 hover:text-white transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0">
                    <Heart className="w-5 h-5" />
                </button>

                {/* Badge */}
                {product.tags && product.tags.length > 0 && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-gold-500 text-white text-[10px] uppercase font-bold tracking-wider">
                        {product.tags[0]}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                    <p className="text-xs text-gold-500 uppercase tracking-wider font-medium">{product.category}</p>
                    <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{product.rating}</span>
                    </div>
                </div>
                <h3 onClick={() => navigate(`/product/${product.id}`)} className="cursor-pointer font-serif text-xl text-gray-900 dark:text-white mb-2 group-hover:text-gold-500 transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 font-light">{product.details}</p>
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-white/10 pt-4">
                    <span className="font-serif text-lg font-medium text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                    <span className="text-xs text-gray-400">({product.reviews} Reviews)</span>
                </div>
            </div>
        </div>
    );
};

export default Products;
