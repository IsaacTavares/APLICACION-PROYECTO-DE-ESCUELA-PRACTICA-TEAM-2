const express = require("express");
const router = express.Router();

const movimientosController = require("../controllers/movimientos.controller");

router.get("/:id/completo", movimientosController.getMovimientoCompleto);

router.get("/", movimientosController.getMovimientos);
router.get("/:id", movimientosController.getDetalle);

router.post("/", movimientosController.createMovimiento);
router.post("/detalle", movimientosController.agregarInsumo);

router.delete("/:id", movimientosController.deleteMovimiento);
router.delete("/detalle/:id", movimientosController.eliminarInsumo);

module.exports = router;