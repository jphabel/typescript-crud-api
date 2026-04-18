import express from 'express';
import { employeeService } from './employee.service';

const router = express.Router();

router.get('/', async (req, res) => {
    const data = await employeeService.getAll();
    res.json(data);
});

router.post('/', async (req, res) => {
    try {
        const data = await employeeService.create(req.body);
        res.json(data);
    } catch {
        res.status(400).json({ error: 'Create failed' });
    }
});

router.put('/:id', async (req, res) => {
    const data = await employeeService.update(Number(req.params.id), req.body);
    if (!data) return res.status(404).json({ error: 'Employee not found' });
    res.json(data);
});

router.delete('/:id', async (req, res) => {
    const ok = await employeeService.delete(Number(req.params.id));
    if (!ok) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Deleted successfully' });
});

export default router;

