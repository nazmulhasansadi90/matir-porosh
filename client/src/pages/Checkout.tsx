import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { ShoppingBag, CreditCard, Banknote, MapPin, Phone, Loader2 } from 'lucide-react';
import { Label } from '../components/ui/label';

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const delivery = subtotal >= 500 ? 0 : 60;
  const total = subtotal + delivery;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to place an order.');
      navigate('/login');
      return;
    }
    if (items.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/orders', { shippingAddress: address, phone });
      clearCart();
      toast.success(`Order placed successfully! Tracking ID: ${res.data.trackingId}`, { duration: 5000 });
      navigate('/profile');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="bg-muted p-6 rounded-full mb-6 text-muted-foreground">
          <ShoppingBag className="h-16 w-16" />
        </div>
        <h2 className="text-2xl font-bold mb-4 font-serif text-primary">Your Cart is Empty</h2>
        <p className="text-muted-foreground mb-8">Go back to the shop page to buy products.</p>
        <Button size="lg" onClick={() => navigate('/shop')}>
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-8 border-b pb-4">
        Checkout
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
              <CardDescription>Provide your delivery address and contact number.</CardDescription>
            </CardHeader>
            <form onSubmit={handleCheckout}>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    Phone Number
                  </Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    required
                    placeholder="e.g. 017xxxxxxxx"
                    className="h-12"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    Delivery Address
                  </Label>
                  <textarea 
                    id="address" 
                    value={address} 
                    onChange={(e) => setAddress(e.target.value)} 
                    required
                    placeholder="House No, Road No, Area, City" 
                    rows={4}
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg flex items-start gap-4">
                  <div className="bg-orange-100 p-2 rounded-full text-orange-600 shrink-0 mt-1">
                    <Banknote className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-800 mb-1 flex items-center gap-2">
                      Cash on Delivery
                    </h4>
                    <p className="text-orange-700/80 text-sm leading-relaxed">
                      Pay when you receive the product. No advance payment required. Safe and trusted.
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-5 w-5" />
                      Confirm Order (COD)
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader className="bg-muted/50 border-b">
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between items-start gap-4 text-sm">
                    <div className="flex-1">
                      <p className="font-medium leading-none">{item.name}</p>
                      <p className="text-muted-foreground mt-1 text-xs">Quantity: {item.quantity}</p>
                    </div>
                    <span className="font-semibold whitespace-nowrap">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 pt-6 border-t border-dashed">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">৳{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Charge</span>
                  <span className="font-medium text-primary">{delivery === 0 ? 'Free' : `৳${delivery}`}</span>
                </div>
                
                <div className="flex justify-between items-center pt-4 mt-2 border-t font-bold text-lg">
                  <span>Total</span>
                  <span className="text-2xl text-primary">৳{total}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
