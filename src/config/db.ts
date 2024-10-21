import { Sequelize } from 'sequelize';


let sequelize: Sequelize;

if (process.env.env === 'local') {
  sequelize = new Sequelize({
    dialect: "mysql",
    host: 'notifications-instance-1.cfomiymsiz2p.us-west-2.rds.amazonaws.com',
    port: 3306,
    username: 'admin',
    password: 'Sck>vKSkrHuhUga*2)fgC8<8Vhkw',
    database: 'notifications-service'
  });

}
else {
  const rdsCredentials = JSON.parse(process.env.rds_credentials || '{}');

  sequelize = new Sequelize({
    dialect: 'mysql',
    host: process.env.rds_host || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: rdsCredentials.username,
    password: rdsCredentials.password,
    database: "notifications"
  });

}



export default sequelize;
