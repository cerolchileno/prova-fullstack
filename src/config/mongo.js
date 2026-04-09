const mongoose = require('mongoose');

mongoose.connect('mongodb://mongo:27017/testdb')
  .then(() => console.log('MongoDB conectado'))
  .catch(console.error);
