import { Sequelize } from "sequelize";
import { dbConfig } from "../../config/index";
const sequelize=new Sequelize({
    dialect:"mysql",
    host: dbConfig.DB_HOST,
    username: dbConfig.DB_NAME,
    password: dbConfig.DB_PASSWORD,
    database: dbConfig.DB_USER,
    logging: true
})

export default sequelize;