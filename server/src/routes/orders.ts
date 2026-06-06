import { Router, Request, Response } from 'express';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Product from '../models/Product';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = Router();

// POST /api/orders — create order from cart (requires auth)
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { shippingAddress, phone } = req.body;
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
      res.status(400).json({ message: 'কার্ট খালি। অর্ডার করতে পারবেন না।' });
      return;
    }

    // Build order items
    const orderItems = cart.items.map((item: any) => ({
      productId: item.productId._id,
      name: item.productId.name,
      price: item.productId.price,
      quantity: item.quantity,
    }));

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharge = subtotal >= 500 ? 0 : 60;

    const order = await Order.create({
      userId: req.userId,
      items: orderItems,
      total: subtotal + deliveryCharge,
      deliveryCharge,
      shippingAddress,
      phone,
    });

    // Clear cart after order
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// GET /api/orders — list user's orders (requires auth)
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// GET /api/orders/track/:trackingId — track order (public)
router.get('/track/:trackingId', async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await Order.findOne({ trackingId: req.params.trackingId });
    if (!order) {
      res.status(404).json({ message: 'অর্ডারটি পাওয়া যায়নি।' });
      return;
    }
    res.json({
      trackingId: order.trackingId,
      status: order.status,
      items: order.items,
      total: order.total,
      createdAt: order.createdAt,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

export default router;
