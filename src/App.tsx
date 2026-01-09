import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import BestSellers from './components/home/BestSellers';
import OurProducts from './components/home/OurProducts';
import AboutUs from './components/home/AboutUs';
import WhyChooseUs from './components/home/WhyChooseUs';
import CustomerReviews from './components/home/Reviews';
import StoreLocations from './components/home/StoreLocations';
import Footer from './components/layout/Footer';
import FloatingUtilities from './components/layout/FloatingUtilities';
import SocialSidebar from './components/layout/SocialSidebar';
import AuthModal from './components/auth/AuthModal';
import ProfileModal from './components/profile/ProfileModal';

import GlobalLoader from './components/ui/GlobalLoader';
import PageLoader from './components/ui/PageLoader';
import { AnimatePresence } from 'framer-motion';

// Lazy Loaded Pages
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Orders = lazy(() => import('./pages/Orders'));
const Reviews = lazy(() => import('./pages/Reviews'));
const Locations = lazy(() => import('./pages/Locations'));
const Contact = lazy(() => import('./pages/Contact'));

// Placeholder Pages (Styled)
const PageContainer = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">{title}</h1>
    <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
      {children || <p>Content coming soon...</p>}
    </div>
  </div>
);

const NotFound = () => <PageContainer title="404 - Page Not Found" />;

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      <AuthProvider>
        <ShopProvider>
          <NotificationProvider>
            <AnimatePresence mode='wait'>
              {isLoading && <GlobalLoader onComplete={() => setIsLoading(false)} />}
            </AnimatePresence>
            {!isLoading && (
              <Router>
                <div className="min-h-screen bg-gray-50 dark:bg-black transition-colors duration-300 relative overflow-x-hidden pb-20 lg:pb-0">
                  {/* Ambient Background Glows */}
                  <div className="fixed inset-0 z-0 pointer-events-none">
                    <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-gold-500/10 blur-[120px] rounded-full mix-blend-screen"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-900/10 blur-[100px] rounded-full mix-blend-screen"></div>
                  </div>

                  <Navbar />

                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={
                        <>
                          <Hero />
                          <BestSellers />
                          <OurProducts />
                          <AboutUs />
                          <WhyChooseUs />
                          <CustomerReviews />
                          <StoreLocations />
                        </>
                      } />
                      <Route path="/products" element={<Products />} />
                      <Route path="/products/:category" element={<Products />} />
                      <Route path="/product/:id" element={<ProductDetails />} />
                      <Route path="/reviews" element={<Reviews />} />
                      <Route path="/locations" element={<Locations />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/favorites" element={<Favorites />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/orders" element={<Orders />} />
                      <Route path="*" element={<NotFound />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>

                  <Footer />
                  <FloatingUtilities />
                  <SocialSidebar />

                  {/* Modals & Overlays */}
                  <AuthModal />
                  <ProfileModal />
                </div>
              </Router>
            )}
          </NotificationProvider>
        </ShopProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
