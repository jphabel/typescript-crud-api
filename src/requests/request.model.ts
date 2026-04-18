import { DataTypes } from 'sequelize';

export default (sequelize: any) => {
    return sequelize.define('Request', {
        type: DataTypes.STRING,
        items: DataTypes.JSON, // IMPORTANT (your frontend uses array)
        status: {
            type: DataTypes.STRING,
            defaultValue: 'Pending'
        },
        date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        userId: DataTypes.INTEGER
    });
};