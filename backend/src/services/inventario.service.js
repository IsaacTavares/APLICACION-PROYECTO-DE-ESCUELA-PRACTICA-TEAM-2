const db = require("../config/db");
const admin = require("../config/firebase");
const Insumos = require("../models/insumos.model");

const registrarMovimiento = (movimiento, callback) => {
    const {
        tipoMovimientoInventario,
        cantidadMovimientoInventario,
        observacionesMovimientoInventario,
        idInsumo,
        idUsuario
    } = movimiento;

    db.beginTransaction((err) => {
        if (err) return callback(err);

        const sqlStock = `
        SELECT stockActualInsumo
        FROM insumos
        WHERE idInsumo = ?
        `;

        db.query(sqlStock, [idInsumo], (err, result) => {

            if (err) {
                return db.rollback(() => callback(err));
            }

            const stockActual = result[0].stockActualInsumo;

            let nuevoStock;

            if (tipoMovimientoInventario === "entrada") {
                nuevoStock = stockActual + cantidadMovimientoInventario;
            } else {

                if (stockActual < cantidadMovimientoInventario) {
                    return db.rollback(() => {
                        callback({ message: "Stock insuficiente" });
                    });
                }

                nuevoStock = stockActual - cantidadMovimientoInventario;
            }

            const sqlUpdateStock = `
            UPDATE insumos
            SET stockActualInsumo = ?
            WHERE idInsumo = ?
            `;

            db.query(sqlUpdateStock, [nuevoStock, idInsumo], (err) => {

                if (err) {
                    return db.rollback(() => callback(err));
                }

                const sqlMovimiento = `
                INSERT INTO movimientosInventario
                (
                tipoMovimientoInventario,
                cantidadMovimientoInventario,
                observacionesMovimientoInventario,
                idInsumo,
                idUsuario
                )
                VALUES (?, ?, ?, ?, ?)
                `;

                db.query(sqlMovimiento, [
                    tipoMovimientoInventario,
                    cantidadMovimientoInventario,
                    observacionesMovimientoInventario,
                    idInsumo,
                    idUsuario
                ], (err) => {

                    if (err) {
                        return db.rollback(() => callback(err));
                    }

                    db.commit((err) => {

                        if (err) {
                            return db.rollback(() => callback(err));
                        }

                        callback(null, {
                            message: "Movimiento registrado",
                            nuevoStock
                        });

                    });

                });

            });

        });

    });
};


const emitirLowStock = async (io) => {

    const productos = await Insumos.getLowStock();

    io.emit("lowStock", productos);

    if (productos.length > 0) {
        enviarNotificacion("Hay productos con bajo stock");
    }
};

const enviarNotificacion = async (mensaje) => {

    db.query("SELECT token FROM tokens", async (err, tokens) => {

        if (err) return console.error(err);

        const lista = tokens.map(t => t.token);

        if (lista.length === 0) return;

        await admin.messaging().sendEachForMulticast({
            tokens: lista,
            notification: {
                title: "Bajo Stock",
                body: mensaje
            }
        });

    });
};

module.exports = {
    registrarMovimiento,
    emitirLowStock
};