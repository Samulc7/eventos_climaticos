const mysql = require('mysq');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'registros_climaticos'
});

module.exports = connection;