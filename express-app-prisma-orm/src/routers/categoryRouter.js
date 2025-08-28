const express = require('express')
const { createCategory, getCategory, getCategoryID, updateCategory, deleteCategory } = require('../controllers/categoryController')
const categoryRouter = express.Router()

categoryRouter.post('/categories', createCategory)
categoryRouter.get('/categories', getCategory)
categoryRouter.get('/categories/:id', getCategoryID);
categoryRouter.post('/categories/:id', updateCategory);
categoryRouter.delete('/categories/:id', deleteCategory);

module.exports = categoryRouter