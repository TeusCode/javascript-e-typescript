//ESTRUTURA FISICA QUE EXISTE DENTRO DO BANCO DE DADOS.

import Sequelize, { Model } from "sequelize";

export default class Foto extends Model {
  static init(sequelize) {
    super.init(
      {
        originalname: {
          type: Sequelize.STRING,
          allowNull: false,
          defaultValue: "",
          validate: {
            notEmpty: {
              msg: "Esse campo não pode ficar vazio",
            },
          },
        },
        filename: {
          type: Sequelize.STRING,
          allowNull: false,
          defaultValue: "",
          validate: {
            notEmpty: {
              msg: "Esse campo não pode ficar vazio",
            },
          },
        },
      },
      {
        sequelize,
      },
    );
    return this;
  }
  static associate(models) {
    this.belongsTo(models.Aluno, { foreignKey: "aluno_id" }); //Associa a tabela Fotos a tabela alunos, pela chave estrangeira aluno_id
  }
}
