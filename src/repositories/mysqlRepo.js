const User = require('../models/mysql/User');

exports.create = (data) => User.create(data);
exports.findAll = () => User.findAll();
exports.update = (id, data) => User.update(data, { where: { id } });
exports.delete = (id) => User.destroy({ where: { id } });
