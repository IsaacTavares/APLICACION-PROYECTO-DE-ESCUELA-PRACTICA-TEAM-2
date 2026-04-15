const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "API SIPGI funcionando"
    });
});

module.exports = router;
