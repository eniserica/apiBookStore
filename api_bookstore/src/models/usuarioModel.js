import { conn } from "../config/sequelize.js";
import { DataTypes } from "sequelize";

const usuarioModel = conn.define(
    "usuario",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },

        senha: {
            type: DataTypes.STRING,
            allowNull: false
        },

        papel: {
            type: DataTypes.ENUM("admin", "user"),
        }

    },
    {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        tableName: 'usuario'
    }
);

export default usuarioModel;
