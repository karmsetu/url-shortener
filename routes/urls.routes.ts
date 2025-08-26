import express from 'express';
import { shortenPostRequestBodySchema } from '../validations/request.validations';
import db from '../db';
import { urlsTable } from '../model';
import { nanoid } from 'nanoid';
import { ensureAuthenticated } from '../middlewares/auth.middleware';
import {
    createUrl,
    deleteByID,
    getAllURLS,
    getUrl,
} from '../services/urls.service';

const router = express.Router();

router.post('/shorten', ensureAuthenticated, async (req, res) => {
    try {
        const validationResult =
            await shortenPostRequestBodySchema.safeParseAsync(req.body);

        if (validationResult.error)
            return res.status(400).json({ error: validationResult.error });

        const { url, code } = validationResult.data;
        const shortCode = code ?? nanoid(6);
        const result = await createUrl({
            shortCode,
            targetURL: url,
            userId: req.user!.id,
        });

        return res.status(201).json({ result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

router.get('/codes', ensureAuthenticated, async (req, res) => {
    const codes = await getAllURLS(req.user?.id!);
    return res.json({ codes });
});

router.delete('/:id', ensureAuthenticated, async (req, res) => {
    await deleteByID(req.params['id'], req.user?.id!);
    return res.status(200).json({ deleted: true });
});

router.get('/:shortCode', async (req, res) => {
    const code = req.params.shortCode;

    const result = await getUrl(code);
    if (!result) return res.status(404).json({ error: `Invalid URL` });

    return res.redirect(result.targetURL);
});

export default router;
