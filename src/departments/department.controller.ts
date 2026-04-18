import express from 'express';
import { departmentService } from './department.service';

const router = express.Router();

// GET ALL
router.get('/', async (req, res) => {
    const data = await departmentService.getAll();
    res.json(data);
});

// CREATE
router.post('/', async (req, res) => {
    try {
        const data = await departmentService.create(req.body);
        res.json(data);
    } catch (err) {
        res.status(400).json({ error: 'Create failed' });
    }
});

// UPDATE
router.put('/:id', async (req, res) => {
    const data = await departmentService.update(Number(req.params.id), req.body);

    if (!data) {
        return res.status(404).json({ error: 'Department not found' });
    }

    res.json(data);
});

// DELETE
router.delete('/:id', async (req, res) => {
    const ok = await departmentService.delete(Number(req.params.id));

    if (!ok) {
        return res.status(404).json({ error: 'Department not found' });
    }

    res.json({ message: 'Deleted successfully' });
});

export default router;