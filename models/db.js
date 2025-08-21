//Criação do Contexto com o Banco de Dados MySQL
const Sequelize = require("sequelize");

const sequelize = new Sequelize("postapp", "root", "123456", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = {
  Sequelize: Sequelize,
  sequelize: sequelize,
};
