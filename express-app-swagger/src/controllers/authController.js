const { res } = require("express")
const { prisma } = require('../config/utils')
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    // #swagger.tags = ['Auth']
    const { email, name, password } = req.body;

    const user = await prisma.user.findUnique({
        where: {
            email // email : user.email
        }
    })

    if (user) {
        res.json({
            data: null,
            message: "Email already registered!",
            status: "Exist!"
        })
    } else {
        const hashedPassword = await bcrypt.hash(password, 10)

        try {
            let user = await prisma.user.create({
                data: {
                    email,
                    name,
                    password: hashedPassword //ambil dari hasil hash ^
                }
            })
            res.json({
                data: null,
                message: "User was successfully registered!",
                status: "Registered!"
            })
            return
        } catch(err) {
            res.json({
                data: null,
                message: err,
                status: "Error"
            })
        }
    }
}

const login = async (req, res) => {
    // #swagger.tags = ['Auth']
    const { email, password } = req.body

    const user = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if (!user || !(await bcrypt.compare(password, user.password))) {
        res.json({
            data: null,
            message: "Invalid email or password",
            status: "Invalid"
        })
        return
    }

    const accessToken = jwt.sign({email}, process.env.JWT_SECRET)
    res.json({accessToken})
}

module.exports = { register, login }