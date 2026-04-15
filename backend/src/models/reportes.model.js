const db = require("../config/db");

exports.getGeneral = (fechaInicio, fechaFin) => {
    return new Promise((resolve, reject) => {

        const sql = `
      SELECT 
        m.idMovimiento,
        m.folio,
        m.cliente,
        m.telefono,
        m.fecha,
        d.cantidad,
        COALESCE(i.nombreInsumo, 'Insumo eliminado') AS nombreInsumo,
        u.nombreUsuario,
        u.apellidoPaterno,
        u.apellidoMaterno
        FROM movimientos m
        JOIN detalle_movimiento d ON m.idMovimiento = d.idMovimiento
        LEFT JOIN insumos i ON d.idInsumo = i.idInsumo
        JOIN usuarios u ON m.idUsuario = u.idUsuario
        WHERE m.fecha BETWEEN ? AND ?
        ORDER BY m.fecha DESC
    `;

        db.query(sql, [fechaInicio, fechaFin], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });

    });
};

exports.getPorInsumo = (idInsumo, fechaInicio, fechaFin) => {
    return new Promise((resolve, reject) => {

        const sql = `
        SELECT 
        i.idInsumo,
        COALESCE(i.nombreInsumo, 'Insumo eliminado') AS nombreInsumo,
        m.idMovimiento,
        m.folio,
        m.cliente,
        m.telefono,
        m.fecha,
        d.cantidad,
        u.nombreUsuario,
        u.apellidoPaterno,
        u.apellidoMaterno
        FROM detalle_movimiento d
        JOIN movimientos m ON d.idMovimiento = m.idMovimiento
        LEFT JOIN insumos i ON d.idInsumo = i.idInsumo
        JOIN usuarios u ON m.idUsuario = u.idUsuario
        WHERE d.idInsumo = ?
        AND m.fecha BETWEEN ? AND ?
        ORDER BY m.fecha DESC
    `;

        db.query(sql, [idInsumo, fechaInicio, fechaFin], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });

    });
};