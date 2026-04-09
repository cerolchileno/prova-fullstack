const service = require('../services/mongoService');

exports.create = async (req, res) => res.json(await service.create(req.body));
exports.getAll = async (req, res) => res.json(await service.getAll());
exports.update = async (req, res) => res.json(await service.update(req.params.id, req.body));
exports.delete = async (req, res) => res.json(await service.delete(req.params.id));
