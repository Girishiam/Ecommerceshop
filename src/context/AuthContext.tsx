import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
    login: (userData: User) => void;
    logout: () => void;
    updateProfile: (data: Partial<User>) => void;
    // Visibilty State
    activeModal: 'login' | 'signup' | 'profile' | null;
    openModal: (modal: 'login' | 'signup' | 'profile') => void;
    closeModal: () => void;
    // Counters
    cartCount: number;
    wishlistCount: number;
    addToCart: () => void;
    addToWishlist: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [activeModal, setActiveModal] = useState<'login' | 'signup' | 'profile' | null>(null);
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);

    const login = (userData: User) => {
        setUser(userData);
        closeModal();
    };

    const logout = () => {
        setUser(null);
        // Optional: Clear tokens
    };

    const updateProfile = (data: Partial<User>) => {
        if (user) {
            setUser({ ...user, ...data });
        }
    };

    const openModal = (modal: 'login' | 'signup' | 'profile') => {
        setActiveModal(modal);
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    const addToCart = () => setCartCount(prev => prev + 1);
    const addToWishlist = () => setWishlistCount(prev => prev + 1);

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isAdmin: false, // Placeholder
            login,
            logout,
            updateProfile,
            activeModal,
            openModal,
            closeModal,
            cartCount,
            wishlistCount,
            addToCart,
            addToWishlist
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
