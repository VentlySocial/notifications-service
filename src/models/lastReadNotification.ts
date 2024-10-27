import { Model, DataTypes, Sequelize } from 'sequelize';
import sequelize from '../config/db';

class LastReadNotification extends Model {
    public userId!: string;
    public lastReadTimestamp!: Date;
}

LastReadNotification.init(
    {
        userId: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        lastReadTimestamp: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'last_read_notifications',
    }
);


export default LastReadNotification;
