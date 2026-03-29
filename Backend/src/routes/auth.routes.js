const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authenticate = require("../middleware/auth");
const { validateRegister, validateLogin } = require("../middleware/validation");

/**
 * POST /api/auth/register
 */
router.post("/register", validateRegister, authController.register);

/**
 * POST /api/auth/login
 */
router.post("/login", validateLogin, authController.login);

/**
 * GET /api/auth/me
 */
router.get("/me", authenticate, authController.getMe);

module.exports = router;
