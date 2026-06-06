import { Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

const CATEGORIES = ['kitchen', 'decor', 'garden', 'lighting', 'gifts', 'heritage', 'new'];

const emptyForm = {
    name: '', price: '', originalPrice: '', category: 'kitchen',
    description: '', image: '', inStock: true, featured: false,
    isNewArrival: false, discount: '',
};

const AdminProducts = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState({ ...emptyForm });
    const [saving, setSaving] = useState(false);

    const load = async () => {
        setLoading(true);
        const res = await api.get('/admin/products');
        setProducts(res.data);
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    const openCreate = () => { setForm({ ...emptyForm }); setEditingId(null); setShowForm(true); };
    const openEdit = (p: any) => {
        setForm({
            name: p.name, price: p.price, originalPrice: p.originalPrice ?? '',
            category: p.category, description: p.description, image: p.image ?? '',
            inStock: p.inStock, featured: p.featured, isNewArrival: p.isNewArrival,
            discount: p.discount ?? '',
        });
        setEditingId(p._id);
        setShowForm(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload: any = {
                ...form,
                price: Number(form.price),
                originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
                discount: form.discount ? Number(form.discount) : undefined,
            };
            if (editingId) {
                await api.put(`/admin/products/${editingId}`, payload);
                toast.success('Product updated');
            } else {
                await api.post('/admin/products', payload);
                toast.success('Product created');
            }
            setShowForm(false);
            load();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Error saving product');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        try {
            await api.delete(`/admin/products/${id}`);
            toast.success('Product deleted');
            setProducts(p => p.filter(x => x._id !== id));
        } catch {
            toast.error('Failed to delete product');
        }
    };

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search products..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <Button onClick={openCreate} className="gap-2">
                    <Plus className="h-4 w-4" /> Add Product
                </Button>
            </div>

            {/* Product Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
                    <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <CardHeader className="border-b sticky top-0 bg-background z-10">
                            <CardTitle className="flex items-center justify-between">
                                {editingId ? 'Edit Product' : 'Add New Product'}
                                <button title="Close" onClick={() => setShowForm(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="sm:col-span-2 space-y-1">
                                        <Label>Product Name *</Label>
                                        <Input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Clay Flower Vase" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label>Price (৳) *</Label>
                                        <Input required type="number" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
                                    </div>
                                    <div className="space-y-1">
                                        <Label>Original Price (৳)</Label>
                                        <Input type="number" min="0" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))} />
                                    </div>
                                    <div className="space-y-1">
                                        <Label>Discount (%)</Label>
                                        <Input type="number" min="0" max="100" value={form.discount} onChange={e => setForm(f => ({ ...f, discount: e.target.value }))} />
                                    </div>
                                    <div className="space-y-1">
                                        <Label>Category *</Label>
                                        <select title="Category" required className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                                            {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                                        </select>
                                    </div>
                                    <div className="sm:col-span-2 space-y-1">
                                        <Label>Image URL</Label>
                                        <Input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." />
                                    </div>
                                    <div className="sm:col-span-2 space-y-1">
                                        <Label>Description</Label>
                                        <textarea className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm min-h-[80px] focus:outline-none focus:ring-1 focus:ring-ring" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Product description..." />
                                    </div>
                                    <div className="flex flex-wrap gap-6">
                                        {([['inStock', 'In Stock'], ['featured', 'Featured'], ['isNewArrival', 'New Arrival']] as const).map(([key, label]) => (
                                            <label key={key} className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="w-4 h-4 accent-orange-500" checked={form[key] as boolean} onChange={e => setForm(f => ({ ...f, [key]: e.target.checked }))} />
                                                <span className="text-sm font-medium">{label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex justify-end gap-3 pt-2 border-t">
                                    <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                                    <Button type="submit" disabled={saving} className="gap-2">
                                        {saving ? 'Saving...' : <><Check className="h-4 w-4" /> {editingId ? 'Update' : 'Create'}</>}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Products Table */}
            <Card>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="flex justify-center py-16"><div className="animate-spin h-8 w-8 rounded-full border-b-2 border-primary" /></div>
                    ) : filtered.length === 0 ? (
                        <p className="text-center py-16 text-muted-foreground">No products found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="border-b bg-muted/50">
                                    <tr>
                                        <th className="text-left px-4 py-3 font-semibold">Product</th>
                                        <th className="text-left px-4 py-3 font-semibold">Category</th>
                                        <th className="text-right px-4 py-3 font-semibold">Price</th>
                                        <th className="text-center px-4 py-3 font-semibold">Status</th>
                                        <th className="text-right px-4 py-3 font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {filtered.map(p => (
                                        <tr key={p._id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-md bg-muted border overflow-hidden shrink-0">
                                                        {p.image ? (
                                                            <img
                                                                src={p.image}
                                                                alt={p.name}
                                                                onError={(e) => {
                                                                    const img = e.currentTarget;
                                                                    img.style.display = 'none';
                                                                    if (img.parentElement) {
                                                                        img.parentElement.innerHTML = '<span class="w-full h-full flex items-center justify-center text-xl">🏺</span>';
                                                                    }
                                                                }}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <span className="w-full h-full flex items-center justify-center text-xl">🏺</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{p.name}</p>
                                                        <div className="flex gap-1 mt-0.5">
                                                            {p.featured && <Badge variant="default" className="text-xs px-1 py-0 h-4 bg-yellow-500">Featured</Badge>}
                                                            {p.isNewArrival && <Badge variant="default" className="text-xs px-1 py-0 h-4 bg-green-500">New</Badge>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 capitalize text-muted-foreground">{p.category}</td>
                                            <td className="px-4 py-3 text-right font-semibold">৳{p.price}</td>
                                            <td className="px-4 py-3 text-center">
                                                <Badge variant={p.inStock ? 'default' : 'outline'} className={p.inStock ? 'bg-green-500' : 'text-red-500 border-red-200'}>
                                                    {p.inStock ? 'In Stock' : 'Out of Stock'}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(p._id, p.name)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminProducts;
