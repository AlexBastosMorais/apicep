const path = require('path');
const { Router } = require('express');
const cepRoutes = require('./cep.routes');

const router = Router();

router.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '../services/index.html'));
});

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use('/cep', cepRoutes);

module.exports = router;
