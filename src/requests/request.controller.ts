import express from 'express';
import { requestService } from './request.service';
import { AuthedRequest } from '../_middleware/auth';
import { Role } from '../_helpers/role';

const router = express.Router();

router.get('/', async (req: AuthedRequest, res) => {
    const isAdmin = req.user?.role === Role.Admin;
    const data = await requestService.getAllForUser(req.user.id, isAdmin);
    res.json(data);
});

router.post('/', async (req: AuthedRequest, res) => {
    try {
        const created = await requestService.createForUser(req.user.id, req.body);
        res.json(created);
    } catch {
        res.status(400).json({ error: 'Create failed' });
    }
});

export default router;

