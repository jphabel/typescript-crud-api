import bcrypt from 'bcryptjs';
import { db } from '../_helpers/db';
import { Role } from '../_helpers/role';

export const accountService = {
    async getAll() {
        return await db.User.findAll();
    },

    async create(data: any & { password: string }) {
        const email = String(data.email).toLowerCase();
        if (await db.User.findOne({ where: { email } })) {
            throw new Error('Email already registered');
        }

        const passwordHash = await bcrypt.hash(data.password, 10);
        const created = await db.User.create({
            title: data.title || 'Mr',
            firstName: data.firstName,
            lastName: data.lastName,
            email,
            passwordHash,
            role: data.role || Role.User,
            verified: data.verified ?? true
        });
        return sanitize(created);
    },

    async update(id: number, data: any & { password?: string }) {
        const user = await db.User.scope('withHash').findByPk(id);
        if (!user) return null;

        if (data.email) user.email = String(data.email).toLowerCase();
        if (data.firstName !== undefined) user.firstName = data.firstName;
        if (data.lastName !== undefined) user.lastName = data.lastName;
        if (data.role !== undefined) user.role = data.role;
        if (data.verified !== undefined) user.verified = !!data.verified;
        if (data.password) user.passwordHash = await bcrypt.hash(data.password, 10);
        await user.save();
        return sanitize(user);
    },

    async resetPassword(id: number, newPassword: string) {
        const user = await db.User.scope('withHash').findByPk(id);
        if (!user) return null;
        user.passwordHash = await bcrypt.hash(newPassword, 10);
        await user.save();
        return true;
    },

    async delete(id: number) {
        const user = await db.User.findByPk(id);
        if (!user) return null;
        await user.destroy();
        return true;
    }
};

function sanitize(user: any) {
    if (!user) return null;
    const plain = user.toJSON ? user.toJSON() : user;
    delete plain.passwordHash;
    return plain;
}

