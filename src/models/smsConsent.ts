import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/db';

class SmsConsent extends Model {
  public uuid!: string;
  public userId!: string;
  public hasConsented!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

SmsConsent.init(
  {
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      primaryKey: true,
    },
    hasConsented: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'sms_consents',
    timestamps: true,
  }
);

export default SmsConsent;
