import * as config from '../../config.json';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';

export interface Database {
    User: any;
    Department: any;
    Employee: any;
    Request: any;
    initialize(): Promise<void>;
}

export const db: Database = {
    User: null,
    Department: null,
    Employee: null,
    Request: null,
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

        const { default: departmentModel } = await import('../departments/department.model');
        db.Department = departmentModel(sequelize);

        const { default: employeeModel } = await import('../employees/employee.model');
        db.Employee = employeeModel(sequelize);

        const { default: requestModel } = await import('../requests/request.model');
        db.Request = requestModel(sequelize);

        // relationships
        if (db.Employee?.belongsTo && db.Department) {
            db.Employee.belongsTo(db.Department, { foreignKey: 'deptId' });
        }
        if (db.Request?.belongsTo && db.User) {
            db.Request.belongsTo(db.User, { foreignKey: 'userId' });
        }

        await sequelize.sync({ alter: true });

        console.log('Database initialized and models synced');
    }
};