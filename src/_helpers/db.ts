import * as config from '../../config.json';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';

export interface Database {
    User: any;
    initialize(): Promise<void>;
}

export const db: Database = {
    User: null,
    async initialize() {
        const { host, port, user, password, database } = (config as any).database;

        const connection = await mysql.createConnection({ host, port, user, password });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
        await connection.end();

        const sequelize = new Sequelize(database, user, password, { 
            host: host,
            port: port,
            dialect: 'mysql' 
        });

        const { default: userModel } = await import('../users/user.model');
        db.User = userModel(sequelize);

        await sequelize.sync({ alter: true });

        console.log('Database initialized and models synced');
    }
};