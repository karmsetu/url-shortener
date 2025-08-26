import express from 'express';
import { signupPostRequestBodySchema } from '../validations/request.validations';
import { hashPasswordWithSalt } from '../utils/hash';
import { createUser, getUserByEmail } from '../services/user.services';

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

export default router;
