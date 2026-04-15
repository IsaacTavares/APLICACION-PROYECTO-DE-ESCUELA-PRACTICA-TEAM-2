const Movimientos = require("../models/movimientos.model");
const Insumos = require("../models/insumos.model");
const { emitirLowStock } = require("./inventario.service");
const db = require("../config/db");

exports.agregarInsumoMovimiento = async (data, io, user) => {

  const { idMovimiento, idInsumo, cantidad } = data;

  return new Promise((resolve, reject) => {

    db.beginTransaction(async (err) => {

      if (err) return reject(err);

      try {

        await Movimientos.agregarDetalle(data);

        await Insumos.updateStock(idInsumo, -cantidad);

        const sqlHistorial = `
          INSERT INTO movimientosinventario 
          (
            tipoMovimientoInventario, 
            cantidadMovimientoInventario, 
            idInsumo, 
            idUsuario, 
            observacionesMovimientoInventario
          )
          VALUES ('salida', ?, ?, ?, ?)
        `;

        await new Promise((res, rej) => {
          db.query(sqlHistorial, [
            cantidad,
            idInsumo,
            user?.idUsuario || 1,
            `Salida por movimiento ID ${idMovimiento}`
          ], (err) => {
            if (err) rej(err);
            else res();
          });
        });

        // commit
        db.commit(async (err) => {
          if (err) return db.rollback(() => reject(err));

          // socket
          await emitirLowStock(io);

          resolve({ message: "Insumo agregado correctamente" });
        });

      } catch (error) {
        db.rollback(() => reject(error));
      }

    });

  });
};