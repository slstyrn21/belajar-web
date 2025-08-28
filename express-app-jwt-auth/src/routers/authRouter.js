const express = require('express')
const { register, login } = require('../controllers/authController')
const { validateLogin, validateRegistration } = require('../middlewares/validation')
const authRouter = express.Router()

authRouter.post("/register", validateRegistration, register)
authRouter.post("/login", validateLogin, login)

module.exports = authRouter