import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./users.js";

const Friendship = sequelize.define("Friendship", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});

User.belongsToMany(User, {
  through: Friendship,
  as: "Friends",
  foreignKey: "userId",
  otherKey: "friendId",
});

export default Friendship;
