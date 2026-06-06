import { ArrowRight, Calendar, Heart, Loader2, LogOut, Mail, MapPin, Package, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const { totalItems: wishlistCount } = useWishlist();
  const { totalItems: cartCount } = useCart();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Error loading orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;

  const joinDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  }) : 'Unknown';

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b pb-6">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">My Dashboard</h1>
          <p className="text-muted-foreground">Manage your profile and orders</p>
        </div>
        <Button variant="destructive" onClick={logout} className="shadow-sm">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Sidebar - User Details */}
        <div className="lg:col-span-4">
          <Card className="shadow-sm sticky top-24">
            <CardContent className="pt-8 pb-6 flex flex-col items-center">
              <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center text-primary border-4 border-background shadow-md mb-4">
                <span className="text-4xl font-bold uppercase">{user.name.charAt(0)}</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-1">{user.name}</h2>
              <div className="flex items-center text-muted-foreground mb-6">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">{user.email}</span>
              </div>

              <div className="w-full space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary/70" />
                    <span className="text-sm font-medium">Joined</span>
                  </div>
                  <span className="text-sm font-semibold">{joinDate}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" asChild className="h-auto py-4 flex flex-col gap-2">
                    <Link to="/wishlist">
                      <Heart className="h-5 w-5 text-destructive" />
                      <div className="text-center">
                        <span className="block text-xs text-muted-foreground">Wishlist</span>
                        <span className="font-bold text-lg">{wishlistCount}</span>
                      </div>
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="h-auto py-4 flex flex-col gap-2">
                    <button onClick={() => (document.querySelector('.cart-badge') as HTMLElement)?.click()}>
                      <ShoppingCart className="h-5 w-5 text-primary" />
                      <div className="text-center">
                        <span className="block text-xs text-muted-foreground">Cart</span>
                        <span className="font-bold text-lg">{cartCount}</span>
                      </div>
                    </button>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Section - Orders */}
        <div className="lg:col-span-8">
          <Card className="shadow-sm h-full">
            <CardHeader className="border-b bg-muted/20">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                My Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                  <p>Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-16">
                  <div className="bg-muted inline-flex p-6 rounded-full mb-4">
                    <Package className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">You haven't placed any orders yet</h3>
                  <p className="text-muted-foreground mb-6">Explore our beautiful clay products and place your first order.</p>
                  <Button asChild>
                    <Link to="/shop">Start Shopping <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors shadow-sm">
                      <div className="bg-muted/50 px-5 py-4 border-b flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Order ID:</span>
                            <span className="text-sm font-mono font-bold bg-background px-2 py-0.5 rounded border">{order.trackingId || order._id.slice(-6).toUpperCase()}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <span className="block text-xs text-muted-foreground mb-1">Total Bill</span>
                            <span className="font-bold text-lg text-primary">৳{order.total}</span>
                          </div>
                          <Badge variant={order.status === 'delivered' ? 'default' : order.status === 'confirmed' || order.status === 'packaging' ? 'secondary' : 'outline'} className={
                            order.status === 'delivered' ? 'bg-green-500 hover:bg-green-600' : ''
                          }>
                            {order.status === 'pending' && 'Pending'}
                            {order.status === 'confirmed' && 'Confirmed'}
                            {order.status === 'packaging' && 'Packaging'}
                            {order.status === 'shipped' && 'Shipped'}
                            {order.status === 'delivered' && 'Delivered'}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-start gap-2 mb-4 p-3 bg-orange-50 rounded-lg text-orange-800 text-sm">
                          <MapPin className="h-5 w-5 shrink-0 text-orange-600" />
                          <div>
                            <span className="font-semibold block mb-0.5">Shipping Address:</span>
                            {order.shippingAddress} (Phone: {order.phone})
                          </div>
                        </div>

                        <div className="space-y-3">
                          <span className="text-sm font-semibold text-muted-foreground block mb-2">Ordered Products:</span>
                          {(order.items ?? []).map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between items-center text-sm py-2 border-b last:border-0 last:pb-0">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-muted rounded flex items-center justify-center text-xl shrink-0 border">
                                  <Package className="h-5 w-5" />
                                </div>
                                <span className="font-medium">{item.name || 'Unknown Product'} <span className="text-muted-foreground ml-1">× {item.quantity}</span></span>
                              </div>
                              <span className="font-semibold">৳{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
