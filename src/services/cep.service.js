const CEP_REGEX = /^\d{8}$/;

function normalizarCep(cep) {
  return cep.replace(/\D/g, '');
}

async function buscarPorCep(cep) {
  const cepLimpo = normalizarCep(cep);

  if (!CEP_REGEX.test(cepLimpo)) {
    const error = new Error('CEP inválido. Use 8 dígitos.');
    error.code = 'CEP_INVALIDO';
    throw error;
  }

  const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);

  if (!response.ok) {
    throw new Error('Falha ao consultar CEP');
  }

  const data = await response.json();

  if (data.erro) {
    return null;
  }

  return {
    cep: data.cep,
    logradouro: data.logradouro,
    complemento: data.complemento,
    bairro: data.bairro,
    cidade: data.localidade,
    uf: data.uf,
  };
}

module.exports = { buscarPorCep };
