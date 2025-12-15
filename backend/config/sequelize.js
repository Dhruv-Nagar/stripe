const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ecommerce", "postgres", "yourpassword", {
  host: "localhost",
  dialect: "postgres",
});

sequelize.sync({ alter: true })   // auto-create & auto-update tables
  .then(() => console.log("Database synced"))
  .catch(err => console.log(err));

module.exports = sequelize;
