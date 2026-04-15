const jwt = require("jsonwebtoken");

const SECRET = "inventario_secret_key";

exports.verificarToken = (req, res, next) => {

    const token = req.headers["authorization"];

    if (!token) {

        return res.status(403).json({
            message: "Token requerido"
        });

    }

    jwt.verify(token, SECRET, (err, decoded) => {

        if (err) {

            return res.status(401).json({
                message: "Token inválido"
            });

        }

        req.usuario = decoded;

        next();

    });

};
