const repo = require('../repositories/mongoRepo');

exports.create = (data) => repo.create(data);
exports.getAll = () => repo.findAll();
exports.update = (id, data) => repo.update(id, data);
exports.delete = (id) => repo.delete(id);
