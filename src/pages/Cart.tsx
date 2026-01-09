import React, { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { Button } from '../components/ui/Button';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
    const { cart, updateQuantity, removeFromCart, cartTotal } = useShop();
    const navigate = useNavigate();

    const cartItems = useMemo(() => {
        return cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            return { ...item, product };
        }).filter(item => item.product); // Filter out invalid ids
    }, [cart]);

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
                <div className="container max-w-md mx-auto px-6 text-center pt-20">
                    <div className="w-20 h-20 bg-gray-200 dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ArrowRight className="w-8 h-8 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-serif text-gray-900 dark:text-white mb-2">Your bag is empty</h2>
                    <p className="text-gray-500 mb-8">Looks like you haven't added any spirits yet.</p>
                    <Button onClick={() => navigate('/products')} className="w-full bg-gold-500 text-black border-none hover:bg-gold-400">
                        Start Shopping
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
            <div className="container max-w-7xl mx-auto px-6">
                <h1 className="text-4xl font-serif text-gray-900 dark:text-white mb-12">Shopping <span className="text-gold-500 italic">Bag</span></h1>

                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map(({ productId, quantity, product }) => product && (
                            <div key={productId} className="flex gap-6 p-6 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl relative group">
                                <div className="w-24 h-32 bg-gray-100 dark:bg-white/5 shrink-0 overflow-hidden rounded-md">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-serif text-lg text-gray-900 dark:text-white cursor-pointer hover:text-gold-500" onClick={() => navigate(`/product/${product.id}`)}>
                                                {product.name}
                                            </h3>
                                            <p className="font-medium text-gray-900 dark:text-white">${(product.price * quantity).toFixed(2)}</p>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1">{product.category} • {product.volume}</p>
                                    </div>

                                    <div className="flex items-center gap-4 mt-4">
                                        <div className="flex items-center bg-gray-100 dark:bg-white/10 rounded-full p-1">
                                            <button onClick={() => updateQuantity(productId, quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white dark:hover:bg-white/10 text-gray-500 dark:text-white">
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-medium text-gray-900 dark:text-white">{quantity}</span>
                                            <button onClick={() => updateQuantity(productId, quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white dark:hover:bg-white/10 text-gray-500 dark:text-white">
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>

                                        <button onClick={() => removeFromCart(productId)} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                                            <Trash2 className="w-3 h-3" /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 rounded-2xl sticky top-32">
                            <h3 className="font-serif text-xl text-gray-900 dark:text-white mb-6">Order Summary</h3>

                            <div className="space-y-4 text-sm mb-6 pb-6 border-b border-gray-200 dark:border-white/10">
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Taxes (Estimated)</span>
                                    <span>${(cartTotal * 0.08).toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between font-serif text-xl text-gray-900 dark:text-white mb-8">
                                <span>Total</span>
                                <span>${(cartTotal * 1.08).toFixed(2)}</span>
                            </div>

                            <Button onClick={() => navigate('/checkout')} className="w-full h-12 text-base bg-gold-500 text-black hover:bg-gold-400 border-none shadow-lg shadow-gold-500/20">
                                Proceed to Checkout
                            </Button>

                            <p className="text-center text-xs text-gray-400 mt-4">Safe & Secure Checkout</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Cart;
