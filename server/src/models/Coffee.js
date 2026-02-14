module.exports = (sequelize, DataTypes) => {
  const Coffee = sequelize.define('Coffee', {
    name: DataTypes.STRING,
    price: DataTypes.INTEGER,
    type: DataTypes.STRING,      // hot / iced / frappe
    status: DataTypes.STRING     // available / soldout
  })

  return Coffee
}
