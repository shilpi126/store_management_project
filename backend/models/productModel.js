const {Sequelize, DataTypes} = require('sequelize');
const sequelize = require("../utils/db.connection")

const Product = sequelize.define('Product',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false

    },
    productName:{
    type:DataTypes.STRING,
    allowNull:false
    },
    description:{
    type:DataTypes.STRING,
    allowNull:false
    },
    price:{
    type:DataTypes.INTEGER,
    allowNull:false
    },
    quantity:{
    type:DataTypes.INTEGER,
    allowNull:false
    }
}
)


module.exports = Product;