const { req, res } = require('express')

// middlewares
const validationBodyMovies = (request, response, next) => {
    let {title, year} = request.body

    if (title === undefined || year === undefined){
        response.json({
            message: "title and year is required"
        })
    } else {
        next()        
    }
}

const validationBodyCategories = (request, response, next) => {
    let {title} = request.body

    if (title === undefined ){
        response.json({
            message: "title/name is required"
        })
    } else {
        next()        
    }
}

const validateRegistration = (req, res, next) => {
    const { email, name, password } = req.body;

    if ( email === undefined || name === undefined || password === undefined) {
        res.json({
            message: "Email, Name and Password is required!"
        })
        return
    } else {
        next()
    }
}

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if ( email === undefined || password === undefined) {
        res.json({
            message: "Email and Password is required!"
        })
        return
    } else {
        next()
    }
}

module.exports = { validationBodyMovies, validationBodyCategories, validateRegistration, validateLogin }