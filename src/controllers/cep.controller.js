const cepService = require('../services/cep.service');

async function buscar(req, res) {
  try {
    const { cep } = req.params;
    const endereco = await cepService.buscarPorCep(cep);

    if (!endereco) {
      return res.status(404).json({ erro: 'CEP não encontrado' });
    }

    return res.json(endereco);
  } catch (error) {
    if (error.code === 'CEP_INVALIDO') {
      return res.status(400).json({ erro: error.message });
    }

    return res.status(500).json({ erro: 'Erro interno do servidor' });
  }
}

module.exports = { buscar };
