import { CreditCard, Heart, Loader2, Minus, Plus, RefreshCcw, ShoppingCart, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

// Inline SVG placeholder — renders Bangla text via the browser's system fonts.
const fallbackImage = (name: string) => {
  const safe = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">` +
    `<rect width="800" height="800" fill="#F5E6D3"/>` +
    `<text x="50%" y="50%" font-family="'Noto Sans Bengali','Hind Siliguri','SolaimanLipi','Kalpurush','Segoe UI',Arial,sans-serif" font-size="44" font-weight="600" fill="#8B4513" text-anchor="middle" dominant-baseline="middle">${safe}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        toast.error('Product not found!');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 className="h-12 w-12 animate-spin mb-4" />
        <p className="font-medium text-lg">Loading...</p>
      </div>
    );
  }

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({ _id: product._id, name: product.name, price: product.price, image: product.image });
    }
    toast.success(`${qty} ${product.name} added to cart!`);
  };

  const isWished = isInWishlist(product._id);

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">

        {/* Image Section */}
        <div className="relative rounded-2xl overflow-hidden bg-muted border border-border shadow-md aspect-square flex items-center justify-center group">
          <img
            src={product.image || fallbackImage(product.name)}
            alt={product.name}
            onError={(e) => {
              const img = e.currentTarget;
              const fb = fallbackImage(product.name);
              if (img.src !== fb) img.src = fb;
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {product.discount && (
            <Badge variant="destructive" className="absolute top-4 left-4 text-sm px-3 py-1 shadow-md">
              -{product.discount}%
            </Badge>
          )}

          <Button
            variant="secondary"
            size="icon"
            className={`absolute top-4 right-4 h-12 w-12 rounded-full shadow-md hover:scale-110 transition-transform ${isWished ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'}`}
            onClick={() => toggleWishlist(product)}
          >
            <Heart className={`h-6 w-6 ${isWished ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <Badge variant="outline" className="w-fit mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-border/50">
            {product.category}
          </Badge>

          <h1 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">৳{product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through decoration-muted-foreground/50">৳{product.originalPrice}</span>
            )}
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            {product.description || 'Very beautiful and high-quality clay product. Perfect for enhancing the beauty of your home.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="flex items-center justify-between border border-input rounded-md w-full sm:w-36 h-12 bg-background">
              <Button variant="ghost" size="icon" onClick={() => setQty(Math.max(1, qty - 1))} className="h-full rounded-none rounded-l-md hover:bg-muted">
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-semibold text-lg w-12 text-center">{qty}</span>
              <Button variant="ghost" size="icon" onClick={() => setQty(qty + 1)} className="h-full rounded-none rounded-r-md hover:bg-muted">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button size="lg" className="flex-1 h-12 text-lg shadow-md" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
          </div>

          <div className="grid gap-4 pt-8 border-t border-border">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Truck className="h-5 w-5" />
              </div>
              <span><strong className="text-foreground font-semibold">Free Delivery</strong> (on orders over 500 BDT)</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <RefreshCcw className="h-5 w-5" />
              </div>
              <span><strong className="text-foreground font-semibold">Easy Returns</strong> within 7 days</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <CreditCard className="h-5 w-5" />
              </div>
              <span><strong className="text-foreground font-semibold">Cash on Delivery (COD)</strong> payment available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
