// types/express.d.ts

import type { TokenPayload } from '../validations/token.validation';

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload | null; // 👈 Add the 'user' property
        }
    }
}

export {};
