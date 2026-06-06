import { Heart, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image?: string;
    discount?: number;
    isNewArrival?: boolean;
    category?: string;
  };
}

// Inline SVG placeholder — renders Bangla text via the browser's system fonts.
const fallbackImage = (name: string) => {
  const safe = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">` +
    `<rect width="600" height="450" fill="#F5E6D3"/>` +
    `<text x="50%" y="50%" font-family="'Noto Sans Bengali','Hind Siliguri','SolaimanLipi','Kalpurush','Segoe UI',Arial,sans-serif" font-size="34" font-weight="600" fill="#8B4513" text-anchor="middle" dominant-baseline="middle">${safe}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ _id: product._id, name: product.name, price: product.price, image: product.image });
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product as any);
  };

  const isWished = isInWishlist(product._id);

  return (
    <Card
      className="group overflow-hidden cursor-pointer transition-all hover:shadow-lg border-border/50 hover:border-primary/20 bg-card"
      onClick={() => navigate(`/product/${product._id}`)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image || fallbackImage(product.name)}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            const fb = fallbackImage(product.name);
            if (img.src !== fb) img.src = fb;
          }}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discount && (
            <Badge variant="destructive" className="font-semibold shadow-sm text-xs">
              -{product.discount}%
            </Badge>
          )}
          {product.isNewArrival && !product.discount && (
            <Badge variant="default" className="font-semibold shadow-sm bg-green-600 hover:bg-green-700 text-xs">
              New
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="secondary"
          size="icon"
          onClick={handleWishlist}
          className={`absolute top-2 right-2 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm ${isWished ? 'text-destructive opacity-100' : 'text-muted-foreground hover:text-destructive'}`}
        >
          <Heart className={`h-4 w-4 ${isWished ? 'fill-current' : ''}`} />
        </Button>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 mb-1" title={product.name}>{product.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-lg text-primary">৳{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">৳{product.originalPrice}</span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
