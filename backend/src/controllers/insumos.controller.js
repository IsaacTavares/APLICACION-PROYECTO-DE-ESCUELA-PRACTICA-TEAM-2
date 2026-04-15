const Insumos = require("../models/insumos.model");
const { emitirLowStock } = require("../services/inventario.service");
const path = require("path");
const fs = require("fs");

exports.getInsumos = async (req, res) => {
    try {
        const data = await Insumos.getAll();
        res.json(data);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

exports.createInsumo = async (req, res) => {
    try {
        const data = req.body;
        const imagen = req.file ? req.file.filename : null;

        const insumo = {
            ...data,
            stockActualInsumo: Number(data.stockActualInsumo) || 0,
            stockMinimoInsumo: Number(data.stockMinimoInsumo) || 0,
            imagenInsumo: imagen
        };

        const result = await Insumos.create(insumo);

        res.json({
            message: "Insumo creado",
            id: result.insertId
        });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

exports.updateInsumo = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const imagen = req.file ? req.file.filename : null;

        const updateData = {
            ...data,
            stockActualInsumo: Number(data.stockActualInsumo) || 0,
            stockMinimoInsumo: Number(data.stockMinimoInsumo) || 0,
            imagenInsumo: imagen
        };

        await Insumos.update(id, updateData);

        res.json({ message: "Insumo actualizado" });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

exports.deleteInsumo = async (req, res) => {
    try {
        const { id } = req.params;

        const imgData = await Insumos.getImagen(id);

        await Insumos.softDelete(id);

        if (imgData?.imagenInsumo) {
            const ruta = path.join(__dirname, "../../uploads/insumos", imgData.imagenInsumo);

            fs.unlink(ruta, (err) => {
                if (err) {
                    console.warn("No se pudo eliminar imagen:", err.message);
                }
            });
        }

        res.json({ message: "Insumo eliminado correctamente" });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

exports.getLowStock = async (req, res) => {
    try {
        const data = await Insumos.getLowStock();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.actualizarStock = async (req, res) => {
    try {
        const { idInsumo, cantidad, tipo } = req.body;

        await Insumos.updateStock(idInsumo, cantidad);


        await emitirLowStock(req.app.get("io"));

        res.json({
            message: "Stock actualizado correctamente"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};