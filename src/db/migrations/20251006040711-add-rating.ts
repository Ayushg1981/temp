import { QueryInterface, DataTypes } from "sequelize";

module.exports = {
  async up(queryInterface: QueryInterface) {
    await queryInterface.addColumn("hotels", "rating", {
      type: DataTypes.DECIMAL(3, 2),
      allowNull: false,
      defaultValue: 0.0,
    });

    await queryInterface.addColumn("hotels", "ratingCount", {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeColumn("hotels", "rating");
    await queryInterface.removeColumn("hotels", "ratingCount");
  },
};
