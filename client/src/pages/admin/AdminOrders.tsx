import { Package, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';

const STATUSES = ['pending', 'confirmed', 'packaging', 'shipped', 'delivered'] as const;
type Status = typeof STATUSES[number];

const statusColor: Record<Status, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
    packaging: 'bg-purple-100 text-purple-800 border-purple-200',
    shipped: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    delivered: 'bg-green-100 text-green-800 border-green-200',
};

const AdminOrders = () => {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [updating, setUpdating] = useState<string | null>(null);

    useEffect(() => {
        api.get('/admin/orders').then(res => setOrders(res.data)).finally(() => setLoading(false));
    }, []);

    const updateStatus = async (id: string, status: Status) => {
        setUpdating(id);
        try {
            const res = await api.patch(`/admin/orders/${id}/status`, { status });
            setOrders(prev => prev.map(o => o._id === id ? { ...o, status: res.data.status } : o));
            toast.success('Order status updated');
        } catch {
            toast.error('Failed to update status');
        } finally {
            setUpdating(null);
        }
    };

    const deleteOrder = async (id: string, trackingId: string) => {
        if (!confirm(`Delete order ${trackingId}? This cannot be undone.`)) return;
        try {
            await api.delete(`/admin/orders/${id}`);
            setOrders(prev => prev.filter(o => o._id !== id));
            toast.success('Order deleted');
        } catch {
            toast.error('Failed to delete order');
        }
    };

    const filtered = orders.filter(o =>
        (o.trackingId || '').toLowerCase().includes(search.toLowerCase()) ||
        (o.userId?.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (o.userId?.email || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by order ID or customer..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            {loading ? (
                <div className="flex justify-center py-16"><div className="animate-spin h-8 w-8 rounded-full border-b-2 border-primary" /></div>
            ) : filtered.length === 0 ? (
                <p className="text-center py-16 text-muted-foreground">No orders found.</p>
            ) : (
                <div className="space-y-4">
                    {filtered.map(order => (
                        <Card key={order._id} className="overflow-hidden">
                            <div className="bg-muted/40 px-5 py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-4 flex-wrap">
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Order</span>
                                        <p className="font-mono font-bold text-sm">{order.trackingId || order._id.slice(-6).toUpperCase()}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Customer</span>
                                        <p className="text-sm font-medium">{order.userId?.name || 'N/A'}</p>
                                        <p className="text-xs text-muted-foreground">{order.userId?.email}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Date</span>
                                        <p className="text-sm">{new Date(order.createdAt).toLocaleDateString('en-GB')}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Total</span>
                                        <p className="text-sm font-bold text-primary">৳{order.total}</p>
                                    </div>
                                </div>

                                {/* Status Selector + Delete */}
                                <div className="flex items-center gap-2">
                                    <select
                                        title="Order status"
                                        aria-label="Order status"
                                        className={`text-xs font-semibold border rounded-full px-3 py-1.5 cursor-pointer focus:outline-none ${statusColor[order.status as Status] || ''}`}
                                        value={order.status}
                                        disabled={updating === order._id}
                                        onChange={e => updateStatus(order._id, e.target.value as Status)}
                                    >
                                        {STATUSES.map(s => (
                                            <option key={s} value={s} className="bg-white text-black font-normal">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                                        ))}
                                    </select>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        title="Delete order"
                                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                                        onClick={() => deleteOrder(order._id, order.trackingId || order._id.slice(-6).toUpperCase())}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            <CardContent className="p-4">
                                <div className="mb-3 text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="font-semibold text-foreground shrink-0">📍</span>
                                    {order.shippingAddress} — {order.phone}
                                </div>
                                <div className="space-y-2">
                                    {(order.items ?? []).map((item: any, i: number) => (
                                        <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b last:border-0">
                                            <div className="flex items-center gap-2">
                                                <Package className="h-4 w-4 text-muted-foreground shrink-0" />
                                                <span>{item.name} <span className="text-muted-foreground">× {item.quantity}</span></span>
                                            </div>
                                            <span className="font-semibold">৳{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>
                                {order.deliveryCharge > 0 && (
                                    <div className="flex justify-between text-sm pt-2 text-muted-foreground">
                                        <span>Delivery Charge</span>
                                        <span>৳{order.deliveryCharge}</span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
