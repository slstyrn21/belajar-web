const { getCurrentUser } = require('../config/libs')
const { prisma } = require('../config/utils')

// await prisma nama_modul create
const createMovie = async (req, res) => {
    // #swagger.tags = ['Movie']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    let {title, year, categoryId } = req.body

    try {
        const pengguna = await getCurrentUser(req.user)
        let movies = await prisma.movie.create({
            data: {
                title,
                year,
                categoryId,
                userId: Number(pengguna.id)
            }
        })
        res.json({
            data: movies,
            message: "Movie was successfully created",
            status: "Success"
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

// await prisma nama_modul findMany (banyak), findUnique (satu aja), findFirst (pertama, satu)
const getMovie = async (req, res) => {
    // #swagger.tags = ['Movie']
    try {
        let movies = await prisma.movie.findMany()
        res.json({
            data: movies,
            message: "Movie was successfully retrieved",
            status: "Success"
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

const getMovieID = async (req, res) => {
    // #swagger.tags = ['Movie']
    try {
        const { id } = req.params

        let movies = await prisma.movie.findFirst({
            where: {
                id: Number(id)
            }
        })
        if (!movies) {
            return res.status(404).json({
                data: null,
                message: "Movies not found",
                status: "Error"
            });
        }
        res.json({
            data: movies,
            message: "Movies was successfully retrieved",
            status: "Success"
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

// await prisma nama_modul update
const updateMovie = async (req, res) => {
    // #swagger.tags = ['Movie']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    let { title, year, categoryId, updated_at } = req.body
    const { id } = req.params

    try {
        const pengguna = await getCurrentUser(req.user)
        let movies = await prisma.movie.update({
            where: {
                id: Number(id)
            },
            data: {
                title,
                year,
                categoryId,
                userId : Number(pengguna.id),
                updated_at
            }
        })
        res.json({
            data: movies,
            message: "Movies was successfully updated",
            status: "Success"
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

// await prisma nama_modul delete
const deleteMovie = async (req, res) => {
    // #swagger.tags = ['Movie']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    const { id } = req.params

    try {
        let movies = await prisma.movie.delete({
            where: {
                id: id
            }
        })
        res.json({
            data: movies,
            message: "Movies was successfully deleted",
            status: "Success"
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

module.exports = { createMovie, getMovie, getMovieID, updateMovie, deleteMovie }
