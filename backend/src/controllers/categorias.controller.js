const Categoria = require("../models/categoria.model");

exports.getCategorias = async (req, res) => {
    try {
        const data = await Categoria.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.crearCategoria = async (req, res) => {
    try {
        const { nombreCategoria, descripcionCategoria } = req.body;

        const result = await Categoria.create({ nombreCategoria, descripcionCategoria });

        res.json({ message: "Categoría creada", id: result.insertId });
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.actualizarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombreCategoria, descripcionCategoria } = req.body;

        await Categoria.update(id, { nombreCategoria, descripcionCategoria });

        res.json({ message: "Categoría actualizada" });
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.eliminarCategoria = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await Categoria.delete(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Categoría no encontrada" });
        }

        res.json({ message: "Categoría eliminada" });

    } catch (error) {

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(400).json({
                message: "No se puede eliminar la categoría porque tiene insumos relacionados"
            });
        }

        res.status(500).json({ message: "Error al eliminar categoría" });
    }
};