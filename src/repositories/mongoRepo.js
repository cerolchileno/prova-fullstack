const User = require('../models/mongo/User');

exports.create = (data) => User.create(data);
exports.findAll = () => User.find();
exports.update = (id, data) => User.findByIdAndUpdate(id, data);
exports.delete = (id) => User.findByIdAndDelete(id);
