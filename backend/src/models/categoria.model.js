const db = require("../config/db");

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM Categorias", (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.create = (categoria) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO Categorias(nombreCategoria, descripcionCategoria) VALUES (?, ?)`;
    db.query(query, [categoria.nombreCategoria, categoria.descripcionCategoria], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.update = (id, categoria) => {
  return new Promise((resolve, reject) => {
    const query = `
      UPDATE Categorias 
      SET nombreCategoria = ?, descripcionCategoria = ?
      WHERE idCategoria = ?
    `;
    db.query(query, [categoria.nombreCategoria, categoria.descripcionCategoria, id], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.delete = (id) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM Categorias WHERE idCategoria = ?", [id], (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};