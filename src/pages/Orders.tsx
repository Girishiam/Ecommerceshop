import React from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { Button } from '../components/ui/Button';
import { Package, Clock, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Orders: React.FC = () => {
    const { orders } = useShop();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 pb-20 transition-colors duration-300">
            <div className="container max-w-5xl mx-auto px-6">
                <h1 className="text-3xl font-serif text-gray-900 dark:text-white mb-8">My <span className="text-gold-500 italic">Orders</span></h1>

                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">

                            {/* Order Header */}
                            <div className="bg-gray-50 dark:bg-white/5 p-6 flex flex-wrap gap-6 justify-between items-center border-b border-gray-200 dark:border-white/10">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Order Placed</p>
                                    <p className="text-gray-900 dark:text-white font-medium">{order.date}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</p>
                                    <p className="text-gray-900 dark:text-white font-medium">${order.total.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Order #</p>
                                    <p className="text-gray-900 dark:text-white font-mono">{order.id}</p>
                                </div>
                                <div className="ml-auto">
                                    <Button variant="outline" size="sm" className="hidden sm:inline-flex">View Invoice</Button>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="p-6">
                                <div className="mb-4">
                                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                        }`}>
                                        {order.status === 'Delivered' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                        {order.status}
                                    </span>
                                </div>

                                <div className="space-y-4">
                                    {order.items.map((item, idx) => {
                                        const product = products.find(p => p.id === item.productId);
                                        if (!product) return null;
                                        return (
                                            <div key={idx} className="flex gap-4 items-center">
                                                <div className="w-16 h-20 bg-gray-100 dark:bg-white/5 rounded overflow-hidden shrink-0">
                                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-gray-900 dark:text-white">{product.name}</h4>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                                <Button onClick={() => navigate(`/product/${product.id}`)} variant="ghost" size="sm" className="text-gold-500">Buy Again</Button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                        </div>
                    ))}

                    {orders.length === 0 && (
                        <div className="text-center py-20 bg-white dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <h2 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No orders yet</h2>
                            <p className="text-gray-500 mb-6">Start filling up your cabinet with premium spirits.</p>
                            <Button onClick={() => navigate('/products')} variant="outline">
                                Start Shopping
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Orders;
