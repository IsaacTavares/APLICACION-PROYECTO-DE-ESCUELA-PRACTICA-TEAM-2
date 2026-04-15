const db = require("../config/db");

exports.getHistorialByInsumo = (req, res) => {

    const { id } = req.params;
    const { tipo, fechaInicio, fechaFin } = req.query;

    let sql = `
    SELECT 
        m.*,
        i.nombreInsumo,
        mo.folio,
        p.nombreProveedor,
        p.apellidoPaternoProveedor,
        p.apellidoMaternoProveedor
    FROM movimientosinventario m
    JOIN insumos i ON m.idInsumo = i.idInsumo
    LEFT JOIN proveedores p ON m.idProveedor = p.idProveedor
    LEFT JOIN movimientos mo 
        ON m.observacionesMovimientoInventario LIKE CONCAT('%', mo.idMovimiento, '%')
    WHERE m.idInsumo = ?
    `;

    let params = [id];

    if (tipo) {
        sql += " AND m.tipoMovimientoInventario = ?";
        params.push(tipo);
    }

    if (fechaInicio && fechaFin) {
        sql += " AND DATE(m.fechaMovimientoInventario) BETWEEN ? AND ?";
        params.push(fechaInicio, fechaFin);
    }

    sql += " ORDER BY m.fechaMovimientoInventario DESC";

    db.query(sql, params, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });

};


exports.getInsumoById = (req, res) => {
    const { id } = req.params;

    const sql = "SELECT nombreInsumo FROM insumos WHERE idInsumo = ?";

    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results[0]);
    });
};