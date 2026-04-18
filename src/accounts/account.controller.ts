import express from 'express';
import { accountService } from './account.service';

const router = express.Router();

router.get('/', async (req, res) => {
    const data = await accountService.getAll();
    res.json(data);
});

router.post('/', async (req, res) => {
    try {
        const created = await accountService.create(req.body);
        res.json(created);
    } catch (err: any) {
        res.status(400).json({ error: err?.message || 'Create failed' });
    }
});

router.put('/:id', async (req, res) => {
    const updated = await accountService.update(Number(req.params.id), req.body);
    if (!updated) return res.status(404).json({ error: 'Account not found' });
    res.json(updated);
});

router.put('/:id/reset-password', async (req, res) => {
    const pw = req.body?.newPassword;
    if (!pw || String(pw).length < 6) return res.status(400).json({ error: 'Password too short' });
    const ok = await accountService.resetPassword(Number(req.params.id), String(pw));
    if (!ok) return res.status(404).json({ error: 'Account not found' });
    res.json({ message: 'Password reset' });
});

router.delete('/:id', async (req, res) => {
    const ok = await accountService.delete(Number(req.params.id));
    if (!ok) return res.status(404).json({ error: 'Account not found' });
    res.json({ message: 'Deleted successfully' });
});

export default router;

