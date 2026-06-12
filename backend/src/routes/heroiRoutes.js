const express = require('express');
const heroiController = require('../controllers/heroiController');

const router = express.Router();

router.get('/herois', heroiController.listarHerois);
router.get('/herois/:id', heroiController.buscarHeroiPorId);
router.post('/herois', heroiController.criarHeroi);
router.put('/herois/:id', heroiController.atualizarHeroi);
router.delete('/herois/:id', heroiController.deletarHeroi);

module.exports = router;
