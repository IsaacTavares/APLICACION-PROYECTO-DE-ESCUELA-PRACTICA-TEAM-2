const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Clave secreta para firmar el token
const SECRET = "inventario_secret_key";

exports.login = (req, res) => {

    // Se obtienen los datos enviados desde el frontend
    const { correoUsuario, passwordUsuario } = req.body;

    // Consulta para obtener el usuario junto con su rol
    const sql = `
    SELECT u.*, r.nombreRol
    FROM usuarios u
    JOIN roles r ON u.idRol = r.idRol
    WHERE u.correoUsuario = ?
    `;

    db.query(sql, [correoUsuario], async (err, result) => {

        // Error en la consulta a la base de datos
        if (err) return res.status(500).json(err);

        // Validación: si el usuario no existe
        if (result.length === 0) {
            return res.status(401).json({
                message: "Usuario no encontrado"
            });
        }

        const usuario = result[0];

        // Comparación de la contraseña ingresada con la encriptada en BD
        const passwordCorrecto = await bcrypt.compare(
            passwordUsuario,
            usuario.passwordUsuario
        );

        // Si la contraseña no coincide
        if (!passwordCorrecto) {
            return res.status(401).json({
                message: "Contraseña incorrecta"
            });
        }

        // Generación del token JWT con datos básicos del usuario
        const token = jwt.sign(
            {
                idUsuario: usuario.idUsuario,
                idRol: usuario.idRol
            },
            SECRET,
            { expiresIn: "8h" } // El token expira en 8 horas
        );

        // Respuesta exitosa con token y datos del usuario
        res.json({
            message: "Login correcto",
            token,
            usuario: {
                idUsuario: usuario.idUsuario,
                nombreUsuario: usuario.nombreUsuario,
                apellidoPaterno: usuario.apellidoPaterno,
                apellidoMaterno: usuario.apellidoMaterno,
                rolUsuario: usuario.nombreRol
            }
        });

    });

};