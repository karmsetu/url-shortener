import express from 'express';
import {
    loginPostRequestBodySchema,
    signupPostRequestBodySchema,
} from '../validations/request.validations';
import { hashPasswordWithSalt } from '../utils/hash';
import { createUser, getUserByEmail } from '../services/user.services';
import { createToken } from '../utils/token';

const router = express.Router();

router.post('/signup', async (req, res) => {
    try {
        const validationResult =
            await signupPostRequestBodySchema.safeParseAsync(req.body);

        if (validationResult.error)
            return res
                .status(400)
                .json({ error: validationResult.error.format() });

        const { email, firstname, password, lastname } = validationResult.data;

        const existingUser = await getUserByEmail(email);

        if (existingUser)
            return res.status(400).json({
                message: `user with this email:${email} already exists`,
            });

        const { hashedPassword, salt } = hashPasswordWithSalt(password);

        const user = await createUser({
            email,
            firstname,
            lastname,
            password: hashedPassword,
            salt,
        });

        return res.status(201).json({ data: { userId: user.id } });
    } catch (error) {
        console.error('🔴 Database Error:', error); // 👈 LOG FULL ERROR
        return res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/login', async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(
        req.body
    );
    if (validationResult.error)
        return res.status(400).json({ error: validationResult.error });

    const { email, password } = validationResult.data;

    const user = await getUserByEmail(email);

    if (!user)
        return res
            .status(404)
            .json({ error: `user with email:${email} doesn't exist.` });

    const { hashedPassword } = hashPasswordWithSalt(password, user.salt);

    if (hashedPassword !== user.password)
        return res.status(400).json({ error: `invalid password` });

    const token = await createToken({ id: user.id });
    return res.json({ token });
});

export default router;
