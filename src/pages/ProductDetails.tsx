import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products, type Product } from '../data/products';
import { Button } from '../components/ui/Button';
import { Star, Minus, Plus, Truck, ShieldCheck, ArrowLeft, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart, toggleWishlist, wishlist } = useShop();
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [quantity, setQuantity] = useState(1);
    const [isZoomed, setIsZoomed] = useState(false);

    useEffect(() => {
        const found = products.find(p => p.id === Number(id));
        setProduct(found);
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) return (
        <div className="min-h-screen pt-32 flex items-center justify-center bg-black">
            <div className="animate-pulse text-gold-500 font-serif text-xl tracking-widest uppercase">Loading Luxury...</div>
        </div>
    );

    const isWishlisted = wishlist?.includes(product.id);

    return (
        <div className="min-h-screen bg-neutral-950 text-white selection:bg-gold-500 selection:text-black">

            {/* Navigation Back Button */}
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => navigate(-1)}
                className="fixed top-24 left-6 z-50 p-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 group"
            >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </motion.button>

            {/* Main Content Container */}
            <div className="container max-w-7xl mx-auto px-6 pt-32 pb-20">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

                    {/* Left: Product Image Showcase */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/5 aspect-[4/5] lg:aspect-auto lg:h-[800px] flex items-center justify-center group"
                    >
                        {/* Background Texture/Blur */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold-900/5 blur-[100px] rounded-full" />

                        <motion.img
                            key={product.image}
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            src={product.image}
                            alt={product.name}
                            className={cn(
                                "relative z-20 max-h-[85%] w-auto object-contain drop-shadow-2xl transition-transform duration-700 ease-out cursor-zoom-in",
                                isZoomed ? "scale-125" : "hover:scale-105"
                            )}
                            onClick={() => setIsZoomed(!isZoomed)}
                        />

                        {/* Image Controls */}
                        <div className="absolute bottom-6 right-6 z-30 flex flex-col gap-4">
                            <button
                                className="p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors"
                                onClick={() => setIsZoomed(!isZoomed)}
                            >
                                <span className="sr-only">Zoom</span>
                                {isZoomed ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </button>
                        </div>
                    </motion.div>

                    {/* Right: Product Details */}
                    <div className="flex flex-col justify-center pt-4 lg:pt-10">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            {/* Breadcrumbs / Badges */}
                            <div className="flex items-center gap-4 mb-6">
                                <span className="px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-none">
                                    {product.category}
                                </span>
                                {product.stock < 10 && (
                                    <span className="flex items-center gap-2 text-red-400 text-xs font-medium uppercase tracking-wider">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                        </span>
                                        Low Stock
                                    </span>
                                )}
                            </div>

                            {/* Title */}
                            <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight tracking-tight">
                                {product.name}
                            </h1>

                            {/* Rating & Reviews */}
                            <div className="flex items-center gap-6 mb-10 text-sm">
                                <div className="flex items-center gap-1 text-gold-400">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-current" : "text-neutral-700")} />
                                    ))}
                                    <span className="ml-2 font-medium text-white">{product.rating}</span>
                                </div>
                                <span className="w-1 h-1 bg-white/20 rounded-full" />
                                <button className="text-gray-400 hover:text-white underline decoration-white/30 hover:decoration-white transition-all">
                                    Read {product.reviews} Verification Reviews
                                </button>
                            </div>

                            {/* Price Section */}
                            <div className="flex items-end gap-6 mb-12 border-b border-white/10 pb-12">
                                <p className="font-serif text-4xl text-gold-500">
                                    ${product.price.toFixed(2)}
                                </p>
                                <span className="text-gray-500 mb-2 text-sm">USD / Bottle</span>
                            </div>

                            {/* Description */}
                            <div className="mb-12">
                                <h3 className="font-serif text-2xl text-white mb-4">The Experience</h3>
                                <p className="text-gray-400 leading-relaxed font-light text-lg">
                                    {product.description}
                                </p>
                            </div>

                            {/* Tasting Notes - Modern Pills */}
                            <div className="mb-12">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Tasting Profile</h3>
                                <div className="flex flex-wrap gap-2">
                                    {product.tastingNotes.map((note) => (
                                        <span
                                            key={note}
                                            className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:border-gold-500/50 hover:bg-gold-500/10 transition-colors cursor-default"
                                        >
                                            {note}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Specs Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4 py-8 border-y border-white/10 mb-12">
                                <div>
                                    <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">ABV</span>
                                    <span className="text-xl font-serif text-white">{product.abv}</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Volume</span>
                                    <span className="text-xl font-serif text-white">{product.volume}</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Origin</span>
                                    <span className="text-xl font-serif text-white">{product.origin}</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-4 rounded-2xl mb-10">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    {/* Quantity Stepper */}
                                    <div className="flex items-center justify-between bg-black/50 border border-white/10 rounded-xl px-4 py-3 sm:w-40">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="font-serif text-lg text-white w-8 text-center">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <Button
                                        onClick={() => addToCart(product.id, quantity)}
                                        size="lg"
                                        className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 text-black hover:from-gold-400 hover:to-gold-500 border-none rounded-xl font-bold text-lg h-auto py-4 shadow-lg shadow-gold-500/20"
                                    >
                                        Add to Cart — ${(product.price * quantity).toFixed(2)}
                                    </Button>

                                    <button
                                        onClick={() => toggleWishlist(product.id)}
                                        className={cn(
                                            "p-4 rounded-xl border transition-all duration-300",
                                            isWishlisted
                                                ? "bg-red-500/10 border-red-500 text-red-500"
                                                : "border-white/10 text-gray-400 hover:border-gold-500 hover:text-gold-500 bg-black/50"
                                        )}
                                    >
                                        <Heart className={cn("w-6 h-6", isWishlisted && "fill-current")} />
                                    </button>
                                </div>
                            </div>

                            {/* Features Icons */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <Truck className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Complementary Shipping</h4>
                                        <p className="text-xs text-gray-500 mt-1">Concierge delivery on orders over $500.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <ShieldCheck className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Certified Authentic</h4>
                                        <p className="text-xs text-gray-500 mt-1">Directly sourced relationships.</p>
                                    </div>
                                </div>
                            </div>

                        </motion.div>
                        {/* Integrated Reviews Section */}
                        <div className="mt-16 pt-10 border-t border-gray-200 dark:border-white/10">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="font-serif text-2xl text-gray-900 dark:text-white">Customer Reviews</h3>
                                <Button variant="outline" size="sm">Write a Review</Button>
                            </div>

                            <div className="space-y-6">
                                {product.reviewsList && product.reviewsList.length > 0 ? (
                                    product.reviewsList.map((review) => (
                                        <div key={review.id} className="bg-gray-100 dark:bg-white/5 p-6 rounded-xl">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-500 flex items-center justify-center font-bold">
                                                        {review.user.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h5 className="text-sm font-bold text-gray-900 dark:text-white">{review.user}</h5>
                                                        <div className="flex text-gold-500">
                                                            {Array.from({ length: 5 }).map((_, i) => (
                                                                <Star key={i} className={cn("w-3 h-3", i < review.rating ? "fill-current" : "text-gray-600")} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="text-xs text-gray-500">{review.date}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">"{review.comment}"</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-10 text-gray-500">
                                        <p>No reviews yet. Be the first to share your experience!</p>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

