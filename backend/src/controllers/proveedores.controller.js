const Proveedor = require("../models/proveedor.model");

exports.getProveedores = async (req, res) => {
    try {
        const data = await Proveedor.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getProveedorById = async (req, res) => {
    try {
        const data = await Proveedor.getById(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "Proveedor no encontrado" });
        }

        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.createProveedor = async (req, res) => {
    try {
        const result = await Proveedor.create(req.body);

        res.json({
            message: "Proveedor creado",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.updateProveedor = async (req, res) => {
    try {
        await Proveedor.update(req.params.id, req.body);

        res.json({
            message: "Proveedor actualizado"
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteProveedor = async (req, res) => {
    try {
        await Proveedor.delete(req.params.id);

        res.json({
            message: "Proveedor eliminado"
        });

    } catch (error) {

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(400).json({
                message: "No se puede eliminar, tiene insumos relacionados"
            });
        }

        res.status(500).json(error);
    }
};