const repo = require('../repositories/mysqlRepo');

exports.create = (data) => repo.create(data);
exports.getAll = () => repo.findAll();
exports.update = (id, data) => repo.update(id, data);
exports.delete = (id) => repo.delete(id);
exports.getById = async (id) => {
  const [rows] = await connection.query(
    "SELECT * FROM users WHERE id = ?",
    [id]
  );

  return rows[0];
};