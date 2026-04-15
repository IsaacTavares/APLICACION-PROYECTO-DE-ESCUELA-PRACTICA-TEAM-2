const TipoInsumo = require("../models/tipoInsumo.model");

exports.getTipos = async (req, res) => {
    try {
        const data = await TipoInsumo.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getTipoById = async (req, res) => {
    try {
        const data = await TipoInsumo.getById(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Tipo no encontrado"
            });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.createTipo = async (req, res) => {
    try {
        const { nombreTipoInsumo } = req.body;

        if (!nombreTipoInsumo) {
            return res.status(400).json({
                message: "El nombre es obligatorio"
            });
        }

        const result = await TipoInsumo.create(req.body);

        res.json({
            message: "Tipo de insumo creado",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.updateTipo = async (req, res) => {
    try {
        await TipoInsumo.update(req.params.id, req.body);

        res.json({
            message: "Tipo actualizado"
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteTipo = async (req, res) => {
    try {
        await TipoInsumo.delete(req.params.id);

        res.json({
            message: "Tipo eliminado"
        });

    } catch (error) {

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(400).json({
                message: "No se puede eliminar, hay insumos relacionados"
            });
        }

        res.status(500).json(error);
    }
};