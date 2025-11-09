import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  hobbies: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  popularityScore: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});

export default User;
