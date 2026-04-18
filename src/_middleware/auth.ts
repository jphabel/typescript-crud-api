import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import * as config from '../../config.json';
import { db } from '../_helpers/db';
import { Role } from '../_helpers/role';

type TokenPayload = jwt.JwtPayload & { sub?: string | number };

export interface AuthedRequest extends Request {
    user?: any;
}

export function authRequired() {
    return async (req: AuthedRequest, res: Response, next: NextFunction) => {
        try {
            const header = req.headers.authorization || '';
            const match = header.match(/^Bearer\s+(.+)$/i);
            if (!match) return res.status(401).json({ error: 'Missing Authorization Bearer token' });

            const token = match[1];
            const decoded = jwt.verify(token, (config as any).jwtSecret);
            if (typeof decoded === 'string') return res.status(401).json({ error: 'Invalid token payload' });
            const payload = decoded as TokenPayload;

            const sub = payload.sub;
            const userId = typeof sub === 'number' ? sub : Number(sub);
            if (!Number.isFinite(userId)) return res.status(401).json({ error: 'Invalid token subject' });

            const user = await db.User.findByPk(userId);
            if (!user) return res.status(401).json({ error: 'Invalid token user' });

            req.user = user;
            next();
        } catch {
            return res.status(401).json({ error: 'Invalid token' });
        }
    };
}

export function adminOnly() {
    return (req: AuthedRequest, res: Response, next: NextFunction) => {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
        if (req.user.role !== Role.Admin) return res.status(403).json({ error: 'Admin only' });
        next();
    };
}
