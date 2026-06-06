import { Router, Response } from 'express';
import Wishlist from '../models/Wishlist';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

// GET /api/wishlist
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.userId }).populate('products');
    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.userId, products: [] });
    }
    res.json(wishlist);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// POST /api/wishlist
router.post('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId } = req.body;
    let wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.userId, products: [productId] });
    } else {
      if (!wishlist.products.includes(productId)) {
        wishlist.products.push(productId);
        await wishlist.save();
      }
    }

    await wishlist.populate('products');
    res.json(wishlist);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// DELETE /api/wishlist/:productId
router.delete('/:productId', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      res.status(404).json({ message: 'উইশলিস্ট পাওয়া যায়নি।' });
      return;
    }

    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== req.params.productId
    );

    await wishlist.save();
    await wishlist.populate('products');
    res.json(wishlist);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

export default router;
