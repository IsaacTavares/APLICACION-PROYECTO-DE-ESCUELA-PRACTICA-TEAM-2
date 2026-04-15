const express = require("express");
const router = express.Router();

const controller = require("../controllers/reportes.controller");

router.post("/general", controller.reporteGeneral);
router.post("/insumo", controller.reportePorInsumo);

module.exports = router;