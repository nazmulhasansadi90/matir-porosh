import { ArrowRight, Clock, Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Card, CardContent } from '../../components/ui/card';

interface Stats {
    totalProducts: number;
    totalOrders: number;
    totalUsers: number;
    totalRevenue: number;
    pendingOrders: number;
}

const AdminDashboard = () => {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/stats').then(res => setStats(res.data)).finally(() => setLoading(false));
    }, []);

    const cards = stats ? [
        { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-blue-500', bg: 'bg-blue-50', link: '/admin/products' },
        { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-orange-500', bg: 'bg-orange-50', link: '/admin/orders' },
        { label: 'Customers', value: stats.totalUsers, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', link: '/admin/users' },
        { label: 'Total Revenue', value: `৳${stats.totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50', link: '/admin/orders' },
    ] : [];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {loading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <Card key={i} className="animate-pulse"><CardContent className="p-6 h-28" /></Card>
                    ))
                    : cards.map(({ label, value, icon: Icon, color, bg, link }) => (
                        <Link key={label} to={link}>
                            <Card className="hover:shadow-md transition-shadow cursor-pointer">
                                <CardContent className="p-6 flex items-center gap-4">
                                    <div className={`p-3 rounded-xl ${bg}`}>
                                        <Icon className={`h-7 w-7 ${color}`} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">{label}</p>
                                        <p className="text-2xl font-bold text-foreground">{value}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))
                }
            </div>

            {/* Pending orders notice */}
            {stats && stats.pendingOrders > 0 && (
                <Card className="border-orange-200 bg-orange-50">
                    <CardContent className="p-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Clock className="h-6 w-6 text-orange-500" />
                            <div>
                                <p className="font-semibold text-orange-800">
                                    {stats.pendingOrders} pending order{stats.pendingOrders > 1 ? 's' : ''} need attention
                                </p>
                                <p className="text-sm text-orange-600">Review and update their status</p>
                            </div>
                        </div>
                        <Link to="/admin/orders" className="flex items-center gap-1 text-sm font-semibold text-orange-700 hover:text-orange-900">
                            View Orders <ArrowRight className="h-4 w-4" />
                        </Link>
                    </CardContent>
                </Card>
            )}

            {/* Quick links */}
            <div>
                <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Link to="/admin/products" className="flex items-center gap-3 p-4 border rounded-xl bg-background hover:border-primary/40 hover:shadow-sm transition-all">
                        <Package className="h-5 w-5 text-primary" />
                        <span className="font-medium">Add New Product</span>
                        <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                    </Link>
                    <Link to="/admin/orders" className="flex items-center gap-3 p-4 border rounded-xl bg-background hover:border-primary/40 hover:shadow-sm transition-all">
                        <ShoppingBag className="h-5 w-5 text-primary" />
                        <span className="font-medium">Manage Orders</span>
                        <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                    </Link>
                    <Link to="/admin/users" className="flex items-center gap-3 p-4 border rounded-xl bg-background hover:border-primary/40 hover:shadow-sm transition-all">
                        <Users className="h-5 w-5 text-primary" />
                        <span className="font-medium">View Customers</span>
                        <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
