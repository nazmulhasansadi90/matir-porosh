import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { Heart, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const { items, loading } = useWishlist();

  return (
    <div className="container mx-auto px-4 py-12 min-h-[60vh]">
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="h-px w-16 bg-primary/30 hidden sm:block"></span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary flex items-center gap-3">
          My Wishlist <Heart className="h-8 w-8 text-destructive fill-destructive" />
        </h1>
        <span className="h-px w-16 bg-primary/30 hidden sm:block"></span>
      </div>
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="font-medium text-lg">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-card rounded-3xl shadow-sm border border-border max-w-2xl mx-auto">
          <div className="bg-muted p-6 rounded-full mb-6">
            <Heart className="h-16 w-16 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-3 text-foreground">Your Wishlist is Empty</h2>
          <p className="text-muted-foreground mb-8 max-w-md">
            You can save your favorite products here so you can easily find them later.
          </p>
          <Button asChild size="lg">
            <Link to="/shop">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {items.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
