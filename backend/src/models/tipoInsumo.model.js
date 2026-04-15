const db = require("../config/db");

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM tipoInsumo", (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM tipoInsumo WHERE idTipoInsumo = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

exports.create = (tipo) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO tipoInsumo (nombreTipoInsumo, descripcionTipoInsumo)
      VALUES (?, ?)
    `;

        db.query(
            sql,
            [tipo.nombreTipoInsumo, tipo.descripcionTipoInsumo],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.update = (id, tipo) => {
    return new Promise((resolve, reject) => {
        const sql = `
      UPDATE tipoInsumo
      SET nombreTipoInsumo = ?, descripcionTipoInsumo = ?
      WHERE idTipoInsumo = ?
    `;

        db.query(
            sql,
            [tipo.nombreTipoInsumo, tipo.descripcionTipoInsumo, id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.delete = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "DELETE FROM tipoInsumo WHERE idTipoInsumo = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};