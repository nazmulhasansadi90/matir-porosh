import { NextFunction, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AuthRequest } from './auth';

const adminMiddleware = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ message: 'অনুমতি নেই। টোকেন প্রয়োজন।' });
            return;
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as { userId: string };
        req.userId = decoded.userId;

        const user = await User.findById(decoded.userId);
        if (!user || !user.isAdmin) {
            res.status(403).json({ message: 'অ্যাডমিন অ্যাক্সেস প্রয়োজন।' });
            return;
        }

        next();
    } catch (error) {
        res.status(401).json({ message: 'অবৈধ টোকেন।' });
    }
};

export default adminMiddleware;
