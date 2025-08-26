import jwt from 'jsonwebtoken';
import {
    userTokenSchema,
    type TokenPayload,
} from '../validations/token.validation';
const JWT_SECRET = process.env.JWT_SECRET!;

export async function createToken(payload: TokenPayload) {
    const validationResult = await userTokenSchema.safeParseAsync(payload);
    if (validationResult.error) throw new Error(validationResult.error.message);

    return jwt.sign(validationResult.data, JWT_SECRET);
}

export function validateToken(token: string): TokenPayload | null {
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        return payload as TokenPayload;
    } catch (error) {
        return null;
    }
}
