const express = require("express");
const router = express.Router();

const controller = require("../controllers/insumos.controller");
const upload = require("../middlewares/upload");

const insumosController = require("../controllers/insumos.controller");

router.get("/", controller.getInsumos);

router.post(
  "/",
  upload.single("imagen"),
  controller.createInsumo
);

router.delete("/:id", controller.deleteInsumo);

router.get('/low-stock', insumosController.getLowStock);


router.put(
  "/:id",
  upload.single("imagen"),
  controller.updateInsumo
);


router.post("/stock", insumosController.actualizarStock);

module.exports = router;