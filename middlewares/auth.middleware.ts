import { type Request, type Response, type NextFunction } from 'express';
import { validateToken } from '../utils/token';

export async function authenticationMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) return next();

    if (!authHeader.startsWith('Bearer'))
        res.status(400).json({
            error: `Authorization header must start with bearer`,
        });

    const token = authHeader.split(' ')[1];

    const payload = validateToken(token);

    req.user = payload;
    next();
}

export async function ensureAuthenticated(
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (!req.user || !req.user.id)
        return res.status(401).json({
            error: `you must be logged in to access this resource`,
        });

    next();
}
