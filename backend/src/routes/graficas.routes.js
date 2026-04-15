const express = require("express");
const router = express.Router();
const controller = require("../controllers/graficas.controller");

router.get("/salidas/7dias", controller.salidas7dias);
router.get("/salidas/mes", controller.salidasMes);
router.get("/salidas/rango", controller.salidasRango);

module.exports = router;