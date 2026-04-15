const express = require("express");
const router = express.Router();

const controller = require("../controllers/unidadesMedida.controller");

router.get("/", controller.getUnidades);
router.get("/:id", controller.getUnidadById);

router.post("/", controller.crearUnidad);

router.put("/:id", controller.actualizarUnidad);

router.delete("/:id", controller.eliminarUnidad);

module.exports = router;