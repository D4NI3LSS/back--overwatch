const mongoose = require('mongoose');

const HeroiSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
    },
    funcao: {
      type: String,
      required: true,
      enum: ['Tanque', 'Dano', 'Suporte'],
    },
    dificuldade: {
      type: Number,
      required: true,
      min: 1,
      max: 3,
    },
    descricao: {
      type: String,
      required: true,
      trim: true,
    },
    foto: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Heroi', HeroiSchema);
