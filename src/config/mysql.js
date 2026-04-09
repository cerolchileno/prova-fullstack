const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('testdb', 'root', 'root', {
  host: 'mysql',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => console.log('MySQL conectado'))
  .catch(console.error);

module.exports = sequelize;
