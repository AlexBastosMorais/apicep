const { Router } = require('express');
const cepController = require('../controllers/cep.controller');

const router = Router();

router.get('/:cep', cepController.buscar);

module.exports = router;
