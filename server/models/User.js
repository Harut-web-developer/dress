const {DataTypes} = require('sequelize');

const sequelize = require("../config/db");
const bcrypt = require("bcryptjs");
// const User = sequelize.define("Users", {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     name: { type: DataTypes.STRING, allowNull: false, unique: false },
//     email: { type: DataTypes.STRING, allowNull: false, unique: true },
//     password: { type: DataTypes.STRING, allowNull: false },
// }, { timestamps: false });
const User = sequelize.define("User", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: "users",
    timestamps: false,
    hooks: {
        beforeValidate: (user) => {
            if (user.changed('password')) {
                return user.hashPassword();
            }
        }
    }
});

// Add instance method to hash password
User.prototype.hashPassword = async function() {
    if (this.password && typeof this.password === 'string') {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    }
};

// Add instance method to check password
User.prototype.checkPassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};


module.exports = User;