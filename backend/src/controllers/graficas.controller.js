const db = require("../config/db");

exports.salidas7dias = (req, res) => {
    const query = `
        SELECT DATE(fechaMovimientoInventario) as fecha,
               SUM(cantidadMovimientoInventario) as total
        FROM movimientosinventario
        WHERE tipoMovimientoInventario = 'salida'
        AND fechaMovimientoInventario >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        GROUP BY DATE(fechaMovimientoInventario)
        ORDER BY fecha;
    `;

    db.query(query, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};


exports.salidasMes = (req, res) => {
    const query = `
        SELECT DATE(fechaMovimientoInventario) as fecha,
               SUM(cantidadMovimientoInventario) as total
        FROM movimientosinventario
        WHERE tipoMovimientoInventario = 'salida'
        AND MONTH(fechaMovimientoInventario) = MONTH(CURDATE())
        AND YEAR(fechaMovimientoInventario) = YEAR(CURDATE())
        GROUP BY DATE(fechaMovimientoInventario)
        ORDER BY fecha;
    `;

    db.query(query, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};


exports.salidasRango = (req, res) => {
    const { inicio, fin } = req.query;

    const query = `
        SELECT DATE(fechaMovimientoInventario) as fecha,
               SUM(cantidadMovimientoInventario) as total
        FROM movimientosinventario
        WHERE tipoMovimientoInventario = 'salida'
        AND fechaMovimientoInventario BETWEEN ? AND ?
        GROUP BY DATE(fechaMovimientoInventario)
        ORDER BY fecha;
    `;

    db.query(query, [inicio, fin], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};