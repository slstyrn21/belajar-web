const express = require('express')
const { createCategory, getCategory, getCategoryID, updateCategory, deleteCategory } = require('../controllers/categoryController')
const { validationBodyCategories } = require('../middlewares/validation')
const authenticateJWT = require('../middlewares/authMiddleware')
const categoryRouter = express.Router()

categoryRouter.post('/categories', authenticateJWT, validationBodyCategories, createCategory)
categoryRouter.get('/categories', getCategory)
categoryRouter.get('/categories/:id', getCategoryID);
categoryRouter.put('/categories/:id', authenticateJWT, validationBodyCategories, updateCategory);
categoryRouter.delete('/categories/:id', authenticateJWT, deleteCategory);

module.exports = categoryRouter