import { createContext, useContext, useState, type ReactNode } from 'react';
import { products } from '../data/products';

export interface CartItem {
    productId: number;
    quantity: number;
}

export interface Order {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    status: 'Processing' | 'Shipped' | 'Delivered';
}

interface ShopContextType {
    cart: CartItem[];
    wishlist: number[]; // Product IDs
    orders: Order[];
    addToCart: (productId: number, quantity?: number) => void;
    removeFromCart: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;
    toggleWishlist: (productId: number) => void;
    placeOrder: (details: any) => void;
    cartTotal: number;
    cartCount: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [orders, setOrders] = useState<Order[]>([
        {
            id: 'ORD-2024-001',
            date: '2024-03-15',
            items: [{ productId: 101, quantity: 1 }],
            total: 45.00,
            status: 'Delivered'
        }
    ]); // Mock initial order

    const addToCart = (productId: number, quantity = 1) => {
        setCart(prev => {
            const existing = prev.find(item => item.productId === productId);
            if (existing) {
                return prev.map(item =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { productId, quantity }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCart(prev => prev.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity < 1) return;
        setCart(prev => prev.map(item =>
            item.productId === productId ? { ...item, quantity } : item
        ));
    };

    const clearCart = () => setCart([]);

    const toggleWishlist = (productId: number) => {
        setWishlist(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    };

    const placeOrder = () => {
        const newOrder: Order = {
            id: `ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
            date: new Date().toISOString().split('T')[0],
            items: [...cart],
            total: cartTotal,
            status: 'Processing'
        };
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
    };

    // Derived values
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cart.reduce((acc, item) => {
        const product = products.find(p => p.id === item.productId);
        return acc + (product ? product.price * item.quantity : 0);
    }, 0);

    return (
        <ShopContext.Provider value={{
            cart,
            wishlist,
            orders,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            toggleWishlist,
            placeOrder,
            cartTotal,
            cartCount
        }}>
            {children}
        </ShopContext.Provider>
    );
};

export const useShop = () => {
    const context = useContext(ShopContext);
    if (context === undefined) {
        throw new Error('useShop must be used within a ShopProvider');
    }
    return context;
};
