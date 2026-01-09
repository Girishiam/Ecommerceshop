import React, { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { Button } from '../components/ui/Button';
import { Trash2, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Favorites: React.FC = () => {
    const { wishlist, toggleWishlist, addToCart } = useShop();
    const navigate = useNavigate();

    const wishlistItems = useMemo(() => {
        return products.filter(p => wishlist.includes(p.id));
    }, [wishlist]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
            <div className="container max-w-7xl mx-auto px-6">

                <h1 className="text-4xl font-serif text-gray-900 dark:text-white mb-8">My <span className="text-gold-500 italic">Wishlist</span></h1>

                {wishlistItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {wishlistItems.map((product) => (
                            <div key={product.id} className="group relative bg-white dark:bg-white/5 rounded-none overflow-hidden hover:shadow-xl transition-all duration-300">

                                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-white/5 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                                        className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white hover:bg-black transition-colors z-20"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="p-6">
                                    <h3 className="font-serif text-lg text-gray-900 dark:text-white mb-2">{product.name}</h3>
                                    <p className="text-gold-500 font-medium mb-4">${product.price.toFixed(2)}</p>
                                    <Button onClick={() => addToCart(product.id)} className="w-full bg-black text-white dark:bg-white dark:text-black hover:bg-gold-500 dark:hover:bg-gold-500 border-none">
                                        Move to Cart
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-6">Save items you love to revisit them later.</p>
                        <Button onClick={() => navigate('/products')} variant="outline">
                            Start Shopping
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
