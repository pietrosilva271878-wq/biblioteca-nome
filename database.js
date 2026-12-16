import 'dotenv/config';
import { Sequelize } from 'sequelize';


export const sequelize = new Sequelize(process.env.DB_NAME, 'root', process.env.DB_PASSWORD, {
    host: 'localhost',
    dialect: 'mysql'
});