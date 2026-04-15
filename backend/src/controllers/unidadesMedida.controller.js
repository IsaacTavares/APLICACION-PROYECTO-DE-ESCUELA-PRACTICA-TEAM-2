const Unidad = require("../models/unidadesMedida.model");

exports.getUnidades = async (req, res) => {
  try {
    const data = await Unidad.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getUnidadById = async (req, res) => {
  try {
    const data = await Unidad.getById(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: "Unidad no encontrada"
      });
    }

    res.json(data);

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.crearUnidad = async (req, res) => {
  try {
    const { nombreUnidadMedida } = req.body;

    if (!nombreUnidadMedida) {
      return res.status(400).json({
        message: "El nombre es obligatorio"
      });
    }

    const result = await Unidad.create(req.body);

    res.json({
      message: "Unidad creada",
      id: result.insertId
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.actualizarUnidad = async (req, res) => {
  try {
    await Unidad.update(req.params.id, req.body);

    res.json({
      message: "Unidad actualizada"
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.eliminarUnidad = async (req, res) => {
  try {
    await Unidad.delete(req.params.id);

    res.json({
      message: "Unidad eliminada"
    });

  } catch (error) {

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(400).json({
        message: "No se puede eliminar porque está en uso en insumos"
      });
    }

    res.status(500).json({
      message: "Error al eliminar unidad"
    });
  }
};