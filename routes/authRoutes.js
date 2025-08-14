const express = require("express");
const { inscrire, connexion } = require("../controllers/authController");

const router = express.Router();

router.post("/register", inscrire);
router.post("/login", connexion);

module.exports = router;
