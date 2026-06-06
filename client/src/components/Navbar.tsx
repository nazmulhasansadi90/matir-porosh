import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Utensils, Brush, Leaf, Lightbulb, Gift, BookOpen, Sparkles, Phone, Tag } from 'lucide-react';

const Navbar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors hover:text-primary ${
      isActive
        ? 'text-primary border-b-2 border-primary'
        : 'text-muted-foreground'
    }`;

  const offerLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors text-destructive hover:text-destructive/80 ${
      isActive ? 'border-b-2 border-destructive' : ''
    }`;

  return (
    <nav className="w-full bg-background border-b shadow-sm sticky top-16 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center overflow-x-auto no-scrollbar gap-2">
          <NavLink to="/" className={linkClass} end><Home className="h-4 w-4" /> Home</NavLink>
          <NavLink to="/shop" className={linkClass}><ShoppingBag className="h-4 w-4" /> All Products</NavLink>
          <NavLink to="/kitchen" className={linkClass}><Utensils className="h-4 w-4" /> Kitchenware</NavLink>
          <NavLink to="/decor" className={linkClass}><Brush className="h-4 w-4" /> Home Decor</NavLink>
          <NavLink to="/garden" className={linkClass}><Leaf className="h-4 w-4" /> Garden</NavLink>
          <NavLink to="/lighting" className={linkClass}><Lightbulb className="h-4 w-4" /> Lighting</NavLink>
          <NavLink to="/gifts" className={linkClass}><Gift className="h-4 w-4" /> Gifts</NavLink>
          <NavLink to="/story" className={linkClass}><BookOpen className="h-4 w-4" /> Artisan Story</NavLink>
          <NavLink to="/new" className={linkClass}><Sparkles className="h-4 w-4" /> New Collection</NavLink>
          <NavLink to="/contact" className={linkClass}><Phone className="h-4 w-4" /> Contact</NavLink>
          <NavLink to="/offers" className={offerLinkClass}><Tag className="h-4 w-4" /> Offers</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
