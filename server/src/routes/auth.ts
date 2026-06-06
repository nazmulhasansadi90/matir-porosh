import { Request, Response, Router } from 'express';
import jwt from 'jsonwebtoken';
import authMiddleware, { AuthRequest } from '../middleware/auth';
import User from '../models/User';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: 'এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট তৈরি করা হয়েছে!' });
      return;
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Generate token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Auto-create admin account if it doesn't exist yet
    if (email === 'admin@matirporosh.com') {
      const existing = await User.findOne({ email });
      if (!existing) {
        await User.create({ name: 'Admin', email, password, isAdmin: true });
      } else if (!existing.isAdmin) {
        existing.isAdmin = true;
        await existing.save();
      }
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      res.status(401).json({ message: 'ইমেইল বা পাসওয়ার্ড ভুল!' });
      return;
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ message: 'ইমেইল বা পাসওয়ার্ড ভুল!' });
      return;
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      res.status(404).json({ message: 'ব্যবহারকারী পাওয়া যায়নি।' });
      return;
    }
    res.json({ _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin, createdAt: user.createdAt });
  } catch (error: any) {
    res.status(500).json({ message: 'সার্ভারে সমস্যা হয়েছে।', error: error.message });
  }
});

export default router;
