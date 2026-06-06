import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import ErrorPage from './ErrorPage';

const CategoryPage = ({ category, title }: { category: string, title: string }) => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products?category=${category}`);
        setProducts(res.data);
      } catch (err) {
        console.error('Error loading products:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="container mx-auto px-4 py-12 min-h-[60vh]">
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="h-px w-16 bg-primary/30 hidden sm:block"></span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary text-center">
          {title}
        </h1>
        <span className="h-px w-16 bg-primary/30 hidden sm:block"></span>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorPage message="পণ্য লোড করতে সমস্যা হয়েছে। সার্ভার মামা ঘুমাচ্ছেন!" />
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/30 rounded-2xl border border-dashed border-border">
          <div className="bg-background p-4 rounded-full shadow-sm mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">There are currently no products in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
