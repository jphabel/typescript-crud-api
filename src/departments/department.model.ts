import { DataTypes } from 'sequelize';

export default (sequelize: any) => {
    return sequelize.define('Department', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING
        }
    });
};