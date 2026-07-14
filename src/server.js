const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
  console.log('Servidor ativo. Pressione Ctrl+C para parar.');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nErro: a porta ${PORT} já está em uso.`);
    console.error('Feche o outro terminal com a API ou use outra porta:');
    console.error('  $env:PORT=3001; node src/server.js');
    process.exit(1);
  }

  console.error('\nErro ao iniciar servidor:', err.message);
  process.exit(1);
});
