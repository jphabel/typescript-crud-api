import express from 'express';
import Joi from 'joi';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import * as config from '../../config.json';
import { db } from '../_helpers/db';
import { Role } from '../_helpers/role';
import { validateRequest } from '../_middleware/validateRequests';
import { authRequired, AuthedRequest } from '../_middleware/auth';

const router = express.Router();

router.post('/register', registerSchema, register);
router.post('/verify-email', verifyEmailSchema, verifyEmail);
router.post('/login', loginSchema, login);
router.get('/profile', authRequired(), profile);
router.put('/profile', authRequired(), updateProfileSchema, updateProfile);

export default router;

function registerSchema(req: any, res: any, next: any) {
    const schema = Joi.object({
        firstName: Joi.string().min(2).required(),
        lastName: Joi.string().min(2).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required()
    });
    validateRequest(req, next, schema);
}

async function register(req: any, res: any) {
    const email = String(req.body.email).toLowerCase();
    const existing = await db.User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Email already registered.' });

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await db.User.create({
        title: 'Mr',
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email,
        passwordHash,
        role: Role.User,
        verified: false
    });

    return res.json({ message: 'Registered', user: sanitizeUser(user) });
}

function verifyEmailSchema(req: any, res: any, next: any) {
    const schema = Joi.object({
        email: Joi.string().email().required()
    });
    validateRequest(req, next, schema);
}

async function verifyEmail(req: any, res: any) {
    const email = String(req.body.email).toLowerCase();
    const user = await db.User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User not found.' });

    user.verified = true;
    await user.save();
    return res.json({ message: 'Verified' });
}

function loginSchema(req: any, res: any, next: any) {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    });
    validateRequest(req, next, schema);
}

async function login(req: any, res: any) {
    const email = String(req.body.email).toLowerCase();
    const user = await db.User.scope('withHash').findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Invalid credentials.' });
    if (!user.verified) return res.status(400).json({ error: 'Email not verified.' });

    const ok = await bcrypt.compare(req.body.password, user.passwordHash);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials.' });

    const token = jwt.sign({ sub: String(user.id) }, (config as any).jwtSecret, { expiresIn: '7d' });
    return res.json({ token, user: sanitizeUser(user) });
}

async function profile(req: AuthedRequest, res: any) {
    return res.json({ user: sanitizeUser(req.user) });
}

function updateProfileSchema(req: any, res: any, next: any) {
    const schema = Joi.object({
        firstName: Joi.string().min(2).required(),
        lastName: Joi.string().min(2).required()
    });
    validateRequest(req, next, schema);
}

async function updateProfile(req: AuthedRequest, res: any) {
    req.user.firstName = req.body.firstName;
    req.user.lastName = req.body.lastName;
    await req.user.save();
    return res.json({ user: sanitizeUser(req.user) });
}

function sanitizeUser(user: any) {
    if (!user) return null;
    const plain = user.toJSON ? user.toJSON() : user;
    delete plain.passwordHash;
    return plain;
}

