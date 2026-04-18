import bcrypt from 'bcryptjs';
import { db } from '../_helpers/db';
import { Role } from '../_helpers/role';
import { User } from './user.model';

export default {
    getAll,
    getById,
    create,
    update,
    delete: _delete
};

async function getAll(): Promise<User[]> {
    return await db.User.findAll();
}

async function getById(id: number): Promise<User> {
    return await getUser(id);
}

async function create(params: any & { password: string }): Promise<void> {
    if (await db.User.findOne({ where: { email: params.email } })) {
        throw new Error(`Email "${params.email}" is already registered`);
    }

    const passwordHash = await bcrypt.hash(params.password, 10);
    await db.User.create({
        ...params,
        passwordHash,
        role: params.role || Role.User,
        verified: params.verified ?? false
    });
}

async function update(id: number, params: Partial<any> & { password?: string }): Promise<void> {
    const user = await getUser(id);
    if (params.password) {
        params.passwordHash = await bcrypt.hash(params.password, 10);
        delete params.password;
    }
    Object.assign(user, params);
    await user.save();
}

async function _delete(id: number): Promise<void> {
    const user = await getUser(id);
    await user.destroy();
}

async function getUser(id: number): Promise<User> {
    const user = await db.User.findByPk(id);
    if (!user) throw new Error('User not found');
    return user;
}