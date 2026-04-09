const express = require("express");
const router = express.Router();

const {
  create,
  getAll,
  getUserById,
  update,
  delete: deleteUser
} = require("../controllers/mysqlController");

// 🔥 AGORA SEM /mysql
router.post("/", create);
router.get("/", getAll);
router.get("/:id", getUserById);
router.put("/:id", update);
router.delete("/:id", deleteUser);

module.exports = router;