const db = require("../config/db");

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        const sql = `
      SELECT u.*, r.nombreRol 
      FROM usuarios u
      INNER JOIN roles r ON u.idRol = r.idRol
    `;

        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM usuarios WHERE idUsuario = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

exports.getByCorreo = (correo) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM usuarios WHERE correoUsuario = ?",
            [correo],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

exports.create = (usuario) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO usuarios 
      (nombreUsuario, apellidoPaterno, apellidoMaterno, correoUsuario, passwordUsuario, idRol, fechaNacimiento, telefono)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

        db.query(sql, [
            usuario.nombreUsuario,
            usuario.apellidoPaterno,
            usuario.apellidoMaterno,
            usuario.correoUsuario,
            usuario.passwordUsuario,
            usuario.idRol,
            usuario.fechaNacimiento,
            usuario.telefono
        ], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.update = (id, usuario) => {
    return new Promise((resolve, reject) => {
        const sql = `
      UPDATE usuarios SET
      nombreUsuario = ?,
      apellidoPaterno = ?,
      apellidoMaterno = ?,
      correoUsuario = ?,
      idRol = ?,
      fechaNacimiento = ?,
      telefono = ?
      WHERE idUsuario = ?
    `;

        db.query(sql, [
            usuario.nombreUsuario,
            usuario.apellidoPaterno,
            usuario.apellidoMaterno,
            usuario.correoUsuario,
            usuario.idRol,
            usuario.fechaNacimiento,
            usuario.telefono,
            id
        ], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

exports.delete = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "DELETE FROM usuarios WHERE idUsuario = ?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};