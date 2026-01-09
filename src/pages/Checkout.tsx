import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Button } from '../components/ui/Button';
import { Truck, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
    const { cartTotal, placeOrder } = useShop();
    const navigate = useNavigate();
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [loading, setLoading] = useState(false);

    const handlePlaceOrder = () => {
        setLoading(true);
        setTimeout(() => {
            placeOrder({});
            setLoading(false);
            navigate('/orders');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
            <div className="container max-w-3xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-serif text-gray-900 dark:text-white mb-2">Secure Checkout</h1>
                    <div className="flex justify-center gap-2 items-center text-sm">
                        <span className={step >= 1 ? "text-gold-500 font-bold" : "text-gray-500"}>Shipping</span>
                        <span className="w-8 h-px bg-gray-300 dark:bg-white/10"></span>
                        <span className={step >= 2 ? "text-gold-500 font-bold" : "text-gray-500"}>Payment</span>
                        <span className="w-8 h-px bg-gray-300 dark:bg-white/10"></span>
                        <span className={step >= 3 ? "text-gold-500 font-bold" : "text-gray-500"}>Review</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-xl">

                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-xl font-serif text-gray-900 dark:text-white flex items-center gap-2"><Truck className="w-5 h-5 text-gold-500" /> Shipping Address</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                                <input type="text" placeholder="Last Name" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                            </div>
                            <input type="text" placeholder="Address" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="City" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                                <input type="text" placeholder="Zip Code" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                            </div>
                            <Button onClick={() => setStep(2)} className="w-full bg-black text-white dark:bg-white dark:text-black border-none mt-4">Continue to Payment</Button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-fade-in">
                            <button onClick={() => setStep(1)} className="text-sm text-gray-500 flex items-center gap-1 mb-2 hover:text-gold-500"><ArrowLeft className="w-4 h-4" /> Back</button>
                            <h2 className="text-xl font-serif text-gray-900 dark:text-white flex items-center gap-2"><CreditCard className="w-5 h-5 text-gold-500" /> Payment Method</h2>

                            <div className="p-4 border border-gold-500/30 bg-gold-500/5 rounded-lg flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full bg-gold-500"></div>
                                <span className="font-medium text-gray-900 dark:text-white">Credit Card (Mock)</span>
                            </div>

                            <input type="text" placeholder="Card Number" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="MM / YY" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                                <input type="text" placeholder="CVC" className="p-3 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg w-full" />
                            </div>

                            <Button onClick={() => setStep(3)} className="w-full bg-black text-white dark:bg-white dark:text-black border-none mt-4">Review Order</Button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-fade-in">
                            <button onClick={() => setStep(2)} className="text-sm text-gray-500 flex items-center gap-1 mb-2 hover:text-gold-500"><ArrowLeft className="w-4 h-4" /> Back</button>
                            <h2 className="text-xl font-serif text-gray-900 dark:text-white flex items-center gap-2"><CheckCircle className="w-5 h-5 text-gold-500" /> Review Order</h2>

                            <div className="py-4 border-y border-gray-200 dark:border-white/10">
                                <div className="flex justify-between mb-2">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="text-gray-900 dark:text-white font-medium">${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-gray-500">Tax</span>
                                    <span className="text-gray-900 dark:text-white font-medium">${(cartTotal * 0.08).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-lg font-serif">
                                    <span className="text-gray-900 dark:text-white">Total</span>
                                    <span className="text-gold-500 font-bold">${(cartTotal * 1.08).toFixed(2)}</span>
                                </div>
                            </div>

                            <Button onClick={handlePlaceOrder} disabled={loading} className="w-full h-12 text-base bg-gold-500 text-black hover:bg-gold-400 border-none shadow-lg shadow-gold-500/20">
                                {loading ? 'Processing...' : 'Confirm & Pay'}
                            </Button>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Checkout;
