const db = require("../config/db");

exports.guardarToken = (req, res) => {

    const { token } = req.body;

    db.query("INSERT INTO tokens (token) VALUES (?)", [token]);

    res.json({ message: "Token guardado" });
};