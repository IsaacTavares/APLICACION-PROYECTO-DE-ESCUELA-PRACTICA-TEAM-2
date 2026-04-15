const db = require("../config/db");

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM unidadesMedida", (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM unidadesMedida WHERE idUnidadMedida = ?",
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
      INSERT INTO unidadesMedida (nombreUnidadMedida, abreviaturaUnidadMedida)
      VALUES (?, ?)
    `;

    db.query(
      sql,
      [data.nombreUnidadMedida, data.abreviaturaUnidadMedida],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

exports.update = (id, data) => {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE unidadesMedida
      SET nombreUnidadMedida = ?, abreviaturaUnidadMedida = ?
      WHERE idUnidadMedida = ?
    `;

    db.query(
      sql,
      [data.nombreUnidadMedida, data.abreviaturaUnidadMedida, id],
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
      "DELETE FROM unidadesMedida WHERE idUnidadMedida = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};