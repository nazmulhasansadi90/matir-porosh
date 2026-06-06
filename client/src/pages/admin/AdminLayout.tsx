import { ChevronRight, LayoutDashboard, LogOut, Menu, Package, ShoppingBag, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/products', label: 'Products', icon: Package },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/admin/users', label: 'Users', icon: Users },
];

const AdminLayout = () => {
    const { isAdmin, logout, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (!loading && !isAdmin) navigate('/login');
    }, [isAdmin, loading, navigate]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
        </div>
    );
    if (!isAdmin) return null;

    const currentLabel = navItems.find(n => n.end ? location.pathname === n.to : location.pathname.startsWith(n.to))?.label ?? 'Admin';

    return (
        <div className="min-h-screen flex bg-muted/30">
            {/* Sidebar */}
            <aside className={cn(
                'fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 text-white flex flex-col transition-transform duration-300',
                sidebarOpen ? 'translate-x-0' : '-translate-x-full',
                'lg:translate-x-0 lg:static lg:flex'
            )}>
                <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
                    <Link to="/admin" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                        <span className="text-2xl">🏺</span>
                        <div>
                            <span className="font-serif font-bold text-lg text-orange-400">Matir Porosh</span>
                            <span className="block text-xs text-zinc-400">Admin Panel</span>
                        </div>
                    </Link>
                    <button title="Close sidebar" className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    {navItems.map(({ to, label, icon: Icon, end }) => {
                        const active = end ? location.pathname === to : location.pathname.startsWith(to);
                        return (
                            <Link
                                key={to}
                                to={to}
                                onClick={() => setSidebarOpen(false)}
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                                    active
                                        ? 'bg-primary text-white'
                                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {label}
                                {active && <ChevronRight className="ml-auto h-4 w-4" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="px-4 pb-6">
                    <Button
                        variant="ghost"
                        className="w-full text-zinc-400 hover:text-white hover:bg-zinc-800 justify-start gap-3"
                        onClick={() => { logout(); navigate('/'); }}
                    >
                        <LogOut className="h-5 w-5" />
                        Logout
                    </Button>
                    <Link to="/" className="block mt-2 text-center text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
                        ← Back to Store
                    </Link>
                </div>
            </aside>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top bar */}
                <header className="sticky top-0 z-30 bg-background border-b shadow-sm px-4 py-3 flex items-center gap-4">
                    <button title="Open sidebar" className="lg:hidden text-muted-foreground hover:text-foreground" onClick={() => setSidebarOpen(true)}>
                        <Menu className="h-6 w-6" />
                    </button>
                    <h1 className="font-bold text-lg text-foreground">{currentLabel}</h1>
                </header>

                <main className="flex-1 p-4 md:p-8 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
