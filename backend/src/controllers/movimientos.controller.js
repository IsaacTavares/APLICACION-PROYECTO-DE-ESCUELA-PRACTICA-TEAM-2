const Movimientos = require("../models/movimientos.model");
const { agregarInsumoMovimiento } = require("../services/movimientos.service");

exports.getMovimientos = async (req, res) => {
    try {
        const data = await Movimientos.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.createMovimiento = async (req, res) => {
    try {
        const result = await Movimientos.create(req.body);

        res.json({
            message: "Movimiento creado",
            idMovimiento: result.insertId
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteMovimiento = async (req, res) => {
    try {
        await Movimientos.softDelete(req.params.id);
        res.json({ message: "Movimiento eliminado" });
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getDetalle = async (req, res) => {
    try {
        const data = await Movimientos.getDetalle(req.params.id);
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.agregarInsumo = async (req, res) => {
    try {
        const result = await agregarInsumoMovimiento(
            req.body,
            req.app.get("io"),
            req.user
        );

        res.json(result);

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.eliminarInsumo = async (req, res) => {
    try {
        await Movimientos.eliminarDetalle(req.params.id);
        res.json({ message: "Insumo eliminado" });
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getMovimientoCompleto = async (req, res) => {
    try {
        const data = await Movimientos.getMovimientoCompleto(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "No encontrado" });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json(error);
    }
};