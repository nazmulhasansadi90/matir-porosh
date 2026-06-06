import { Heart, LayoutDashboard, LogIn, LogOut, Package, Search, ShoppingBag, ShoppingCart, User, UserPlus } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenTracking: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenTracking }) => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast('Searching for: ' + searchQuery + '\n(Search feature coming soon)', { icon: '🔍' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0">
          <ShoppingBag className="h-8 w-8 text-primary" />
          <span className="font-serif text-2xl font-bold text-primary hidden sm:inline-block">
            Matir Porosh
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl hidden md:flex items-center relative">
          <Input
            type="text"
            placeholder="Search for earthen products... pots, vases, showpieces..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pr-10 rounded-full border-primary/20 focus-visible:ring-primary"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSearch}
            className="absolute right-0 rounded-r-full text-muted-foreground hover:text-primary"
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Button variant="default" size="sm" asChild className="hidden sm:flex bg-zinc-900 hover:bg-zinc-800">
                  <Link to="/admin">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Admin Panel
                  </Link>
                </Button>
              )}
              {!isAdmin && (
                <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
                  <Link to="/profile">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Link>
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={logout} className="hidden sm:flex text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Link>
              </Button>
              <Button variant="default" size="sm" asChild className="hidden sm:flex">
                <Link to="/signup">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Register
                </Link>
              </Button>
            </>
          )}

          <div className="flex items-center gap-1 sm:gap-2">
            {!isAdmin && (
              <>
                <Button variant="ghost" size="icon" asChild className="relative">
                  <Link to="/wishlist" title="Wishlist">
                    <Heart className="h-5 w-5" />
                    {wishlistCount > 0 && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full p-0 text-xs">
                        {wishlistCount}
                      </Badge>
                    )}
                  </Link>
                </Button>

                <Button variant="ghost" size="icon" onClick={onOpenTracking} title="Track Order">
                  <Package className="h-5 w-5" />
                </Button>

                <Button variant="ghost" size="icon" onClick={onOpenCart} className="relative cart-badge" title="Cart">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <Badge variant="default" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full p-0 text-xs bg-primary text-primary-foreground">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
