const db = require("../config/db");

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM proveedores", (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM proveedores WHERE idProveedor = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result[0]);
      }
    );
  });
};

exports.create = (data) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO proveedores 
      (codigoProveedor, nombreProveedor, apellidoPaternoProveedor, apellidoMaternoProveedor)
      VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
      data.codigoProveedor,
      data.nombreProveedor,
      data.apellidoPaternoProveedor,
      data.apellidoMaternoProveedor
    ], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.update = (id, data) => {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE proveedores SET
      codigoProveedor = ?,
      nombreProveedor = ?,
      apellidoPaternoProveedor = ?,
      apellidoMaternoProveedor = ?
      WHERE idProveedor = ?
    `;

    db.query(sql, [
      data.codigoProveedor,
      data.nombreProveedor,
      data.apellidoPaternoProveedor,
      data.apellidoMaternoProveedor,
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
      "DELETE FROM proveedores WHERE idProveedor = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};