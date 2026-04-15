const Roles = require("../models/roles.model");

exports.getRoles = async (req, res) => {
    try {
        const data = await Roles.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getRolById = async (req, res) => {
    try {
        const data = await Roles.getById(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "Rol no encontrado" });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.createRol = async (req, res) => {
    try {
        const { nombreRol, descripcionRol } = req.body;

        if (!nombreRol) {
            return res.status(400).json({
                message: "El nombre del rol es obligatorio"
            });
        }

        const result = await Roles.create(req.body);

        res.json({
            message: "Rol creado",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.updateRol = async (req, res) => {
    try {
        await Roles.update(req.params.id, req.body);

        res.json({
            message: "Rol actualizado"
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteRol = async (req, res) => {
    try {
        await Roles.delete(req.params.id);

        res.json({
            message: "Rol eliminado"
        });

    } catch (error) {

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(400).json({
                message: "No se puede eliminar, hay usuarios con este rol"
            });
        }

        res.status(500).json(error);
    }
};