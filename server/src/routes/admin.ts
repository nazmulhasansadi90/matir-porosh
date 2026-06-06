import { Response, Router } from 'express';
import adminMiddleware from '../middleware/adminAuth';
import { AuthRequest } from '../middleware/auth';
import Order from '../models/Order';
import Product from '../models/Product';
import User from '../models/User';

const router = Router();

// All admin routes require admin auth
router.use(adminMiddleware);

// ─── DASHBOARD STATS ────────────────────────────────────────────
// GET /api/admin/stats
router.get('/stats', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [totalProducts, totalOrders, totalUsers, orders] = await Promise.all([
            Product.countDocuments(),
            Order.countDocuments(),
            User.countDocuments({ isAdmin: false }),
            Order.find().select('total status'),
        ]);

        const totalRevenue = orders
            .filter((o) => o.status !== 'pending')
            .reduce((sum, o) => sum + o.total, 0);

        const pendingOrders = orders.filter((o) => o.status === 'pending').length;

        res.json({ totalProducts, totalOrders, totalUsers, totalRevenue, pendingOrders });
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// ─── PRODUCTS ───────────────────────────────────────────────────
// GET /api/admin/products
router.get('/products', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// POST /api/admin/products
router.post('/products', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error: any) {
        res.status(400).json({ message: 'পণ্য তৈরি করতে সমস্যা।', error: error.message });
    }
});

// PUT /api/admin/products/:id
router.put('/products/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!product) {
            res.status(404).json({ message: 'পণ্য পাওয়া যায়নি।' });
            return;
        }
        res.json(product);
    } catch (error: any) {
        res.status(400).json({ message: 'পণ্য আপডেট করতে সমস্যা।', error: error.message });
    }
});

// DELETE /api/admin/products/:id
router.delete('/products/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            res.status(404).json({ message: 'পণ্য পাওয়া যায়নি।' });
            return;
        }
        res.json({ message: 'পণ্য মুছে ফেলা হয়েছে।' });
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// ─── ORDERS ─────────────────────────────────────────────────────
// GET /api/admin/orders
router.get('/orders', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }).populate('userId', 'name email');
        res.json(orders);
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// DELETE /api/admin/orders/:id
router.delete('/orders/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) {
            res.status(404).json({ message: 'অর্ডার পাওয়া যায়নি।' });
            return;
        }
        res.json({ message: 'অর্ডার মুছে ফেলা হয়েছে।' });
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// PATCH /api/admin/orders/:id/status
router.patch('/orders/:id/status', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'packaging', 'shipped', 'delivered'];
        if (!validStatuses.includes(status)) {
            res.status(400).json({ message: 'অবৈধ স্ট্যাটাস।' });
            return;
        }
        const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!order) {
            res.status(404).json({ message: 'অর্ডার পাওয়া যায়নি।' });
            return;
        }
        res.json(order);
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// ─── USERS ──────────────────────────────────────────────────────
// GET /api/admin/users
router.get('/users', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const users = await User.find({ isAdmin: { $ne: true } }).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const user = await User.findOneAndDelete({ _id: req.params.id, isAdmin: false });
        if (!user) {
            res.status(404).json({ message: 'ব্যবহারকারী পাওয়া যায়নি।' });
            return;
        }
        res.json({ message: 'ব্যবহারকারী মুছে ফেলা হয়েছে।' });
    } catch (error: any) {
        res.status(500).json({ message: 'সার্ভারে সমস্যা।', error: error.message });
    }
});

export default router;
