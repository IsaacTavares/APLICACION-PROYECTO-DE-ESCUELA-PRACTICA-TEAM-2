const Reportes = require("../models/reportes.model");

exports.reporteGeneral = async (req, res) => {
    try {
        const { fechaInicio, fechaFin } = req.body;

        if (!fechaInicio || !fechaFin) {
            return res.status(400).json({
                message: "Debe enviar fechaInicio y fechaFin"
            });
        }

        const data = await Reportes.getGeneral(fechaInicio, fechaFin);

        res.json(data);

    } catch (error) {
        console.log("ERROR REPORTE GENERAL:", error);
        res.status(500).json(error);
    }
};

exports.reportePorInsumo = async (req, res) => {
    try {
        const { idInsumo, fechaInicio, fechaFin } = req.body;

        if (!idInsumo || !fechaInicio || !fechaFin) {
            return res.status(400).json({
                message: "Faltan datos requeridos"
            });
        }

        const data = await Reportes.getPorInsumo(idInsumo, fechaInicio, fechaFin);

        res.json(data);

    } catch (error) {
        console.log("ERROR REPORTE INSUMO:", error);
        res.status(500).json(error);
    }
};