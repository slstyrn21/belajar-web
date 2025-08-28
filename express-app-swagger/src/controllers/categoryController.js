const { getCurrentUser } = require('../config/libs')
const { prisma } = require('../config/utils')

// await prisma nama_modul create
const createCategory = async (req, res) => {
    // #swagger.tags = ['Category']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    let {title, description} = req.body

    try {
        const pengguna = await getCurrentUser(request.user)
        let categories = await prisma.category.create({
            data: {
                title,
                description,
                userId : Number(pengguna.id)
            }
        })
        res.json({
            data: categories,
            message: "Category was successfully created",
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
const getCategory = async (req, res) => {
    // #swagger.tags = ['Category']
    try {
        let categories = await prisma.category.findMany()
        res.json({
            data: categories,
            message: "Category was successfully retrieved",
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


const getCategoryID = async (req, res) => {
    // #swagger.tags = ['Category']
    try {
        const { id } = req.params

        let categories = await prisma.category.findFirst({
            where: {
                id: Number(id)
            }
        })
        if (!categories) {
            return res.status(404).json({
                data: null,
                message: "Category not found",
                status: "Error"
            });
        }
        res.json({
            data: categories,
            message: "Category was successfully retrieved",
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
const updateCategory = async (req, res) => {
    // #swagger.tags = ['Category']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    let {title, description, updated_at} = req.body
    const { id } = req.params

    try {
        const pengguna = await getCurrentUser(request.user)
        let categories = await prisma.category.update({
            where: {
                id: Number(id)
            },
            data: {
                title,
                description,
                userId: Number(pengguna.id),
                updated_at
            }
        })
        res.json({
            data: categories,
            message: "Category was successfully updated",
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
const deleteCategory = async (req, res) => {
    // #swagger.tags = ['Category']
    /* #swagger.security = [{
            "bearerAuth": []
    }] */
    const { id } = req.params

    try {
        let categories = await prisma.category.delete({
            where: {
                id: id
            }
        })
        res.json({
            data: categories,
            message: "Category was successfully deleted",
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

module.exports = { createCategory, getCategory, getCategoryID, updateCategory, deleteCategory }
