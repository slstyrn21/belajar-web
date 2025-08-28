const { req, res } = require('express')
const jwt = require("jsonwebtoken")

const authenticateJWT = (req, res, next) => {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
        res.json({
            message: "Access denied, token missing!"
        }) 
        return
    }

    const token = authHeader.split(" ")[1]

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            res.json({
                message: "Invalid or expired token!"
            })
            return
        } else {
            req.user = user
            next()
        }
    })
}

module.exports = authenticateJWT