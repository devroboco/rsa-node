const { runMenu } = require('./ui/menu');

runMenu().catch(err => {
  console.error('Erro fatal:', err);
  process.exit(1);
});
