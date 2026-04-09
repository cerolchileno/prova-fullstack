const service = require('../services/mysqlService');

// CRUD padrão
exports.create = async (req, res) => {
  const result = await service.create(req.body);
  res.json(result);
};

exports.getAll = async (req, res) => {
  const result = await service.getAll();
  res.json(result);
};

exports.update = async (req, res) => {
  const result = await service.update(req.params.id, req.body);
  res.json(result);
};

exports.delete = async (req, res) => {
  const result = await service.delete(req.params.id);
  res.json(result);
};

// 🔥 GET BY ID (usando o service)
exports.getUserById = async (req, res) => {
  const result = await service.getById(req.params.id);

  if (!result) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  res.json(result);
};