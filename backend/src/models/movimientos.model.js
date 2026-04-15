const db = require("../config/db");

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        const sql = `
      SELECT 
        m.*, 
        CONCAT(u.nombreUsuario, ' ', u.apellidoPaterno, ' ', u.apellidoMaterno) AS nombreCompleto
      FROM movimientos m
      LEFT JOIN usuarios u ON m.idUsuario = u.idUsuario
      WHERE m.activo = 1
    `;
        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.create = (data) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO movimientos (folio, cliente, telefono, idUsuario)
      VALUES (?, ?, ?, ?)
    `;
        db.query(sql, [
            data.folio,
            data.cliente,
            data.telefono,
            data.idUsuario
        ], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.softDelete = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "UPDATE movimientos SET activo = 0 WHERE idMovimiento = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.getDetalle = (id) => {
    return new Promise((resolve, reject) => {
        const sql = `
      SELECT 
        d.*, 
        d.fechaAgregado, 
        COALESCE(i.nombreInsumo, 'Insumo eliminado') AS nombreInsumo,
        i.imagenInsumo
      FROM detalle_movimiento d
      LEFT JOIN insumos i ON d.idInsumo = i.idInsumo
      WHERE d.idMovimiento = ?
    `;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.agregarDetalle = (data) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO detalle_movimiento (idMovimiento, idInsumo, cantidad)
      VALUES (?, ?, ?)
    `;
        db.query(sql, [
            data.idMovimiento,
            data.idInsumo,
            data.cantidad
        ], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.eliminarDetalle = (idDetalle) => {
    return new Promise((resolve, reject) => {
        db.query(
            "DELETE FROM detalle_movimiento WHERE idDetalle = ?",
            [idDetalle],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};


exports.getMovimientoCompleto = (id) => {
    return new Promise((resolve, reject) => {

        const sqlMovimiento = `
      SELECT 
        m.*,
        u.nombreUsuario,
        u.apellidoPaterno,
        u.apellidoMaterno
      FROM movimientos m
      LEFT JOIN usuarios u ON m.idUsuario = u.idUsuario
      WHERE m.idMovimiento = ?
    `;

        db.query(sqlMovimiento, [id], (err, movimiento) => {

            if (err) return reject(err);

            if (movimiento.length === 0) {
                return resolve(null);
            }

            const sqlDetalle = `
        SELECT 
          d.*,
          i.nombreInsumo,
          i.imagenInsumo
        FROM detalle_movimiento d
        LEFT JOIN insumos i ON d.idInsumo = i.idInsumo
        WHERE d.idMovimiento = ?
      `;

            db.query(sqlDetalle, [id], (err2, detalles) => {

                if (err2) return reject(err2);

                resolve({
                    movimiento: movimiento[0],
                    detalles: detalles
                });

            });

        });

    });
};