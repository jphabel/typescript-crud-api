import { db } from '../_helpers/db';

export const requestService = {
    async getAllForUser(userId: number, isAdmin: boolean) {
        if (isAdmin) {
            return await db.Request.findAll({
                include: [
                    {
                        model: db.User,
                        attributes: ['lastName']
                    }
                ]
            });
        }
        return await db.Request.findAll({ where: { userId } });
    },

    async createForUser(userId: number, data: any) {
        return await db.Request.create({ ...data, userId });
    }
};

