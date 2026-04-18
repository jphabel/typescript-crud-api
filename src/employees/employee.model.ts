import { DataTypes } from 'sequelize';

export default (sequelize: any) => {
    return sequelize.define('Employee', {
        employeeId: DataTypes.STRING,
        email: DataTypes.STRING,
        position: DataTypes.STRING,
        deptId: DataTypes.INTEGER,
        hireDate: DataTypes.DATE
    });
};