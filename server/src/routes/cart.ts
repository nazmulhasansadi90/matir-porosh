import { Router, Response } from 'express';
import Cart from '../models/Cart';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = Router();

// All cart routes require authentication
router.use(authMiddleware);

// GET /api/cart
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    if (!cart) {
      cart = await Cart.create({ userId: req.userId, items: [] });
    }
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// POST /api/cart
router.post('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId, quantity = 1 } = req.body;

    let cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      cart = await Cart.create({ userId: req.userId, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// PUT /api/cart/:productId
router.put('/:productId', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      res.status(404).json({ message: 'কার্ট পাওয়া যায়নি।' });
      return;
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === req.params.productId
    );

    if (!item) {
      res.status(404).json({ message: 'পণ্যটি কার্টে নেই।' });
      return;
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.productId.toString() !== req.params.productId
      );
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// DELETE /api/cart/:productId
router.delete('/:productId', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      res.status(404).json({ message: 'কার্ট পাওয়া যায়নি।' });
      return;
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== req.params.productId
    );

    await cart.save();
    await cart.populate('items.productId');
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

export default router;
