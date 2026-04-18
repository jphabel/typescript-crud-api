import { db } from '../_helpers/db';

export const employeeService = {
    async getAll() {
        return await db.Employee.findAll();
    },

    async getById(id: number) {
        return await db.Employee.findByPk(id);
    },

    async create(data: any) {
        return await db.Employee.create(data);
    },

    async update(id: number, data: any) {
        const emp = await db.Employee.findByPk(id);
        if (!emp) return null;
        await emp.update(data);
        return emp;
    },

    async delete(id: number) {
        const emp = await db.Employee.findByPk(id);
        if (!emp) return null;
        await emp.destroy();
        return true;
    }
};

