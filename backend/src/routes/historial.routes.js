const express = require("express");
const router = express.Router();
const historial = require("../controllers/historial.controller");

router.get("/:id", historial.getHistorialByInsumo);

module.exports = router;