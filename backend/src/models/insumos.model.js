const db = require("../config/db");

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        const sql = `
      SELECT 
        i.idInsumo,
        i.codigoInsumo,
        i.nombreInsumo,
        i.descripcionInsumo,
        i.stockActualInsumo,
        i.stockMinimoInsumo,
        i.imagenInsumo,
        i.idCategoria,
        i.idUnidadMedida,
        i.idTipoInsumo,
        c.nombreCategoria,
        u.nombreUnidadMedida,
        u.abreviaturaUnidadMedida,
        t.nombreTipoInsumo,
        i.idProveedor
      FROM insumos i
      LEFT JOIN categorias c ON i.idCategoria = c.idCategoria
      LEFT JOIN unidadesMedida u ON i.idUnidadMedida = u.idUnidadMedida
      LEFT JOIN tipoInsumo t ON i.idTipoInsumo = t.idTipoInsumo
      WHERE i.activo = 1
    `;
        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.create = (insumo) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO insumos
      (
        codigoInsumo,
        nombreInsumo,
        descripcionInsumo,
        stockActualInsumo,
        stockMinimoInsumo,
        idTipoInsumo,
        idUnidadMedida,
        imagenInsumo,
        idCategoria,
        idProveedor
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        db.query(sql, [
            insumo.codigoInsumo,
            insumo.nombreInsumo,
            insumo.descripcionInsumo,
            insumo.stockActualInsumo,
            insumo.stockMinimoInsumo,
            insumo.idTipoInsumo || null,
            insumo.idUnidadMedida || null,
            insumo.imagenInsumo || null,
            insumo.idCategoria || null,
            insumo.idProveedor || null
        ], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.update = (id, data) => {
    return new Promise((resolve, reject) => {

        let query = `
      UPDATE insumos SET
      codigoInsumo=?,
      nombreInsumo=?,
      descripcionInsumo=?,
      stockActualInsumo=?,
      stockMinimoInsumo=?,
      idCategoria=?,
      idUnidadMedida=?,
      idTipoInsumo=?,
      idProveedor=?
    `;

        let values = [
            data.codigoInsumo,
            data.nombreInsumo,
            data.descripcionInsumo,
            data.stockActualInsumo,
            data.stockMinimoInsumo,
            data.idCategoria,
            data.idUnidadMedida,
            data.idTipoInsumo,
            data.idProveedor
        ];

        if (data.imagenInsumo) {
            query += `, imagenInsumo=?`;
            values.push(data.imagenInsumo);
        }

        query += ` WHERE idInsumo=?`;
        values.push(id);

        db.query(query, values, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });

    });
};

exports.softDelete = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `UPDATE insumos SET activo = 0 WHERE idInsumo = ?`,
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.getImagen = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT imagenInsumo FROM insumos WHERE idInsumo = ?`,
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

exports.updateStock = (idInsumo, cantidad) => {
    return new Promise((resolve, reject) => {
        const sql = `
      UPDATE insumos
      SET stockActualInsumo = stockActualInsumo + ?
      WHERE idInsumo = ?
    `;
        db.query(sql, [cantidad, idInsumo], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.getLowStock = () => {
    return new Promise((resolve, reject) => {
        db.query(`
      SELECT * FROM insumos
      WHERE stockActualInsumo <= stockMinimoInsumo
    `, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};