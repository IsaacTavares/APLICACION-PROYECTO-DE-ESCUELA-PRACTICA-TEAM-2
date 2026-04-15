const express = require("express");
const cors = require("cors");

const authRoutes = require("./auth/auth.routes");

const unidadesRoutes = require("./routes/unidadesMedida.routes");

const app = express();

app.use(cors());
app.use(express.json());

const usuariosRoutes = require("./routes/usuarios.routes");
const rolesRoutes = require("./routes/roles.routes");
const tipoRoutes = require("./routes/tipoInsumo.routes");
const insumosRoutes = require("./routes/insumos.routes");
const movimientosRoutes = require("./routes/movimientos.routes");

const categoriasRoutes = require("./routes/categorias.routes");
const proveedoresRoutes = require("./routes/proveedores.routes");

const reportesRoutes = require("./routes/reportes.routes");

const historialRoutes = require("./routes/historial.routes");

const graficasRoutes = require("./routes/graficas.routes");

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/roles", rolesRoutes);
app.use("/api/tipos", tipoRoutes);
app.use("/api/unidades", unidadesRoutes);
app.use("/api/insumos", insumosRoutes);
app.use("/api/movimientos", movimientosRoutes);

app.use("/unidades", unidadesRoutes);

app.use("/api/reportes", reportesRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/proveedores", proveedoresRoutes);

app.use("/api/movimientos", movimientosRoutes);

app.use("/categorias",categoriasRoutes);

app.use("/api/historial", historialRoutes);

app.use('/uploads', express.static('uploads'));

app.use("/api/graficas", graficasRoutes);

app.use("/api/tokens", require("./routes/tokens.routes"));


module.exports = app;
