import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/db';

export default class PushNotificationRegistration extends Model {
  public userId!: number;
  public platformId!: string;
  public token!: string;
}

PushNotificationRegistration.init({
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: true
  },
  platformId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    primaryKey: false
  }
}, {
  sequelize,
  modelName: 'PushNotificationRegistration',
  tableName: 'push_notification_registrations',
});
