const db = require("../config/db");

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM roles", (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM roles WHERE idRol = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

exports.create = (rol) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO roles (nombreRol, descripcionRol)
      VALUES (?, ?)
    `;

        db.query(
            sql,
            [rol.nombreRol, rol.descripcionRol],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.update = (id, rol) => {
    return new Promise((resolve, reject) => {
        const sql = `
      UPDATE roles
      SET nombreRol = ?, descripcionRol = ?
      WHERE idRol = ?
    `;

        db.query(
            sql,
            [rol.nombreRol, rol.descripcionRol, id],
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
            "DELETE FROM roles WHERE idRol = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};