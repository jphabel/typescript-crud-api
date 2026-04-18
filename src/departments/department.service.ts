import { db } from '../_helpers/db';

export const departmentService = {
    
    async getAll() {
        return await db.Department.findAll();
    },

    async getById(id: number) {
        return await db.Department.findByPk(id);
    },

    async create(data: any) {
        return await db.Department.create(data);
    },

    async update(id: number, data: any) {
        const dept = await db.Department.findByPk(id);
        if (!dept) return null;

        await dept.update(data);
        return dept;
    },

    async delete(id: number) {
        const dept = await db.Department.findByPk(id);
        if (!dept) return null;

        await dept.destroy();
        return true;
    }
};