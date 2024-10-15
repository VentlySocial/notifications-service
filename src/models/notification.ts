import { Model, DataTypes, Sequelize } from 'sequelize';
import sequelize from '../config/db';

export class Notification extends Model {
    public id!: number;
    public uuid!: string;
    public userId!: number;
    public message!: string;
    public notificationTimestamp!: Date;
    public actionTypeId?: number;
    public actionEntityId?: string;
    public secondaryActionEntityId?: string;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Notification.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        uuid: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
        },
        userId: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        message: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        notificationTimestamp: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        actionTypeId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        actionEntityId: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        secondaryActionEntityId: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'notifications',
        indexes: [
            {
                fields: ['userId'],
            },
            {
                fields: ['uuid'],
            },
        ],
    }
);

export default Notification;

