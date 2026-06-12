const Heroi = require('../models/Heroi');

async function listarHerois(req, res) {
  try {
    const herois = await Heroi.find().sort({ createdAt: -1 });
    return res.json(herois);
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao listar heróis.' });
  }
}

async function buscarHeroiPorId(req, res) {
  try {
    const heroi = await Heroi.findById(req.params.id);

    if (!heroi) {
      return res.status(404).json({ mensagem: 'Herói não encontrado.' });
    }

    return res.json(heroi);
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao buscar herói.' });
  }
}

async function criarHeroi(req, res) {
  try {
    const { nome, funcao, dificuldade, descricao, foto } = req.body;

    const heroi = await Heroi.create({ nome, funcao, dificuldade, descricao, foto });
    return res.status(201).json(heroi);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ mensagem: 'Erro ao criar herói.', erro: error.message });
  }
}

async function atualizarHeroi(req, res) {
  try {
    const { nome, funcao, dificuldade, descricao, foto } = req.body;

    const heroi = await Heroi.findByIdAndUpdate(
      req.params.id,
      { nome, funcao, dificuldade, descricao, foto },
      { new: true, runValidators: true }
    );

    if (!heroi) {
      return res.status(404).json({ mensagem: 'Herói não encontrado.' });
    }

    return res.json(heroi);
  } catch (error) {
    return res.status(400).json({ mensagem: 'Erro ao atualizar herói.', erro: error.message });
  }
}

async function deletarHeroi(req, res) {
  try {
    const heroi = await Heroi.findByIdAndDelete(req.params.id);

    if (!heroi) {
      return res.status(404).json({ mensagem: 'Herói não encontrado.' });
    }

    return res.json({ mensagem: 'Herói removido com sucesso.' });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao deletar herói.' });
  }
}

module.exports = {
  listarHerois,
  buscarHeroiPorId,
  criarHeroi,
  atualizarHeroi,
  deletarHeroi,
};
