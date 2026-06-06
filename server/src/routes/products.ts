import { Router, Request, Response } from 'express';
import Product from '../models/Product';

const router = Router();

// GET /api/products
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured, isNew, search } = req.query;
    const filter: any = {};

    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (isNew === 'true') filter.isNewArrival = true;
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ message: 'পণ্য পাওয়া যায়নি।' });
      return;
    }
    res.json(product);
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

export default router;
