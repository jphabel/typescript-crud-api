import express from 'express';
const router = express.Router();
import  userService  from './user.service';

// routes
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', _delete);

router.get('/', (req, res) => {
    res.json({ message: 'Users endpoint working' });
});

export default router;

function getAll(req: any, res: any, next: any) {
    userService.getAll()
        .then((users: any) => res.json(users))
        .catch(next);
}

function getById(req: any, res: any, next: any) {
    userService.getById(req.params.id)
        .then((user: any) => res.json(user))
        .catch(next);
}

function create(req: any, res: any, next: any) {
    userService.create(req.body)
        .then(() => res.json({ message: 'User created' }))
        .catch(next);
}

function update(req: any, res: any, next: any) {
    userService.update(req.params.id, req.body)
        .then((user: any) => res.json(user))
        .catch(next);
}

function _delete(req: any, res: any, next: any) {
    userService.delete(req.params.id)
        .then(() => res.json({ message: 'User deleted' }))
        .catch(next);
}