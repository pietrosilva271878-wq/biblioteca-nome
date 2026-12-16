import { Sequelize, DataTypes } from 'sequelize'
import { sequelize } from '../database.js'

export const Aluno = sequelize.define('Aluno', {
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
  
}, {
    tableName: 'alunos'
});