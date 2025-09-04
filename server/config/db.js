const {Sequelize} = require('sequelize');
const sequelize = new Sequelize("dress", "root", "", {
    host: "localhost",
    dialect: "mysql",
})
sequelize.authenticate()
.then(() => console.log("MySQL connected"))
.catch(error => console.log(error));

module.exports = sequelize;