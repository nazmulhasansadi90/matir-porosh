import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/db';
import adminRoutes from './routes/admin';
import authRoutes from './routes/auth';
import cartRoutes from './routes/cart';
import orderRoutes from './routes/orders';
import productRoutes from './routes/products';
import wishlistRoutes from './routes/wishlist';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed CORS origins — local dev defaults plus any URLs in CLIENT_URL
// (comma-separated). On Vercel, set CLIENT_URL to your deployed frontend URL.
const defaultOrigins = ['http://localhost:5173', 'http://localhost:3000'];
const envOrigins = (process.env.CLIENT_URL ?? '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultOrigins, ...envOrigins])];

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    // Allow same-origin/no-origin requests (e.g. curl, server-to-server)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    // Allow any *.vercel.app preview URL in non-production for easier testing
    if (process.env.NODE_ENV !== 'production' && /\.vercel\.app$/.test(new URL(origin).hostname)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

// Ensure DB connection on every request (cached after the first call).
// Required for serverless platforms like Vercel where each cold start
// spins up a fresh Node process.
app.use(async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Oh, Your Server is Healthy 🏺' });
});

// Only start a long-running HTTP listener when NOT running on Vercel.
// On Vercel, the app is invoked as a serverless handler via api/index.ts.
if (!process.env.VERCEL) {
  const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🏺 Joss mamma , your server is running on port ${PORT}`);
    });
  };
  startServer();
}

export default app;
