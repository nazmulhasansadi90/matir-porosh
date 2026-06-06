import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Components
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import Header from './components/Header';
import Navbar from './components/Navbar';
import TopBar from './components/TopBar';
import TrackingModal from './components/TrackingModal';

// Pages
import About from './pages/About';
import CategoryPage from './pages/CategoryPage';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import ErrorPage from './pages/ErrorPage';
import FAQ from './pages/FAQ';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Offers from './pages/Offers';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ProductDetails from './pages/ProductDetails';
import Profile from './pages/Profile';
import ReturnPolicy from './pages/ReturnPolicy';
import Signup from './pages/Signup';
import WishlistPage from './pages/Wishlist';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminUsers from './pages/admin/AdminUsers';

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  const handleOpenCart = () => setIsCartOpen(true);
  const handleOpenTracking = () => setIsTrackingOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <TopBar />
      <Header onOpenCart={handleOpenCart} onOpenTracking={handleOpenTracking} />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<WishlistPage />} />

          {/* Shop / All Products */}
          <Route path="/shop" element={<CategoryPage category="" title="All Products" />} />

          {/* Categories */}
          <Route path="/kitchen" element={<CategoryPage category="kitchen" title="Kitchenware" />} />
          <Route path="/decor" element={<CategoryPage category="decor" title="Home Decor" />} />
          <Route path="/garden" element={<CategoryPage category="garden" title="Garden" />} />
          <Route path="/lighting" element={<CategoryPage category="lighting" title="Lighting" />} />
          <Route path="/gifts" element={<CategoryPage category="gifts" title="Gifts" />} />
          <Route path="/new" element={<CategoryPage category="new" title="New Collection" />} />
          <Route path="/story" element={<CategoryPage category="heritage" title="Heritage Collection" />} />

          {/* Info Pages */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/error" element={<ErrorPage />} />

          {/* 404 — must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <TrackingModal isOpen={isTrackingOpen} onClose={() => setIsTrackingOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <Toaster position="top-right" toastOptions={{
              style: { fontFamily: "'Hind Siliguri', sans-serif" }
            }} />
            <Routes>
              {/* Admin routes — no store layout */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>
              {/* Store routes */}
              <Route path="*" element={<AppContent />} />
            </Routes>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
