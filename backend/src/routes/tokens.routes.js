const express = require("express");
const router = express.Router();
const { guardarToken } = require("../controllers/tokens.controller");

router.post("/", guardarToken);

module.exports = router;