import express from 'express';
import { shortenPostRequestBodySchema } from '../validations/request.validations';
import db from '../db';
import { urlsTable, usersTable } from '../model';
import { nanoid } from 'nanoid';

const router = express.Router();

router.post('/shorten', async (req, res) => {
    try {
        const userID = req.user?.id;

        if (!userID)
            return res.status(401).json({
                error: `you must be logged in to access this resource`,
            });

        const validationResult =
            await shortenPostRequestBodySchema.safeParseAsync(req.body);

        if (validationResult.error)
            return res.status(400).json({ error: validationResult.error });

        const { url, code } = validationResult.data;
        const shortCode = code ?? nanoid(6);
        const [result] = await db
            .insert(urlsTable)
            .values({ shortCode, targetURL: url, userId: userID })
            .returning({
                id: urlsTable.id,
                shortCode: urlsTable.shortCode,
                targetURL: urlsTable.targetURL,
            });
        return res.status(201).json({ result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

export default router;
