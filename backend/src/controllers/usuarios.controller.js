const Usuarios = require("../models/usuarios.model");
const bcrypt = require("bcrypt");

exports.getUsuarios = async (req, res) => {
    try {
        const data = await Usuarios.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getUsuarioById = async (req, res) => {
    try {
        const data = await Usuarios.getById(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.createUsuario = async (req, res) => {
    try {
        const usuario = req.body;

        if (!usuario.correoUsuario || !usuario.passwordUsuario) {
            return res.status(400).json({
                message: "Correo y contraseña son obligatorios"
            });
        }

        const existe = await Usuarios.getByCorreo(usuario.correoUsuario);

        if (existe) {
            return res.status(400).json({
                message: "El correo ya está registrado"
            });
        }

        const salt = await bcrypt.genSalt(10);
        usuario.passwordUsuario = await bcrypt.hash(usuario.passwordUsuario, salt);

        const result = await Usuarios.create(usuario);

        res.json({
            message: "Usuario creado",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.updateUsuario = async (req, res) => {
    try {
        await Usuarios.update(req.params.id, req.body);

        res.json({
            message: "Usuario actualizado"
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteUsuario = async (req, res) => {
    try {
        await Usuarios.delete(req.params.id);

        res.json({
            message: "Usuario eliminado"
        });

    } catch (error) {

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(400).json({
                message: "No se puede eliminar, tiene registros relacionados"
            });
        }

        res.status(500).json({
            message: "Error al eliminar usuario"
        });
    }
};