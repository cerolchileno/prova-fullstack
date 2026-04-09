const express = require('express');
const app = express();

app.use(express.json());

require('./config/mysql');
require('./config/mongo');

// ROTAS
app.use('/mysql', require('./routes/mysqlRoutes'));
app.use('/mongo', require('./routes/mongoRoutes'));

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));