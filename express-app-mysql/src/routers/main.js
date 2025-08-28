const express = require('express')
const { createMovie, readMovie, updateMovie, deleteMovie } = require('../controllers/movieController')
const validateMovie = require('../middlewares/validateMovie')
const mainRouter = express.Router()

mainRouter.post('/movies', validateMovie, createMovie)
mainRouter.get('/movies', readMovie)
mainRouter.put('/movies/:id', validateMovie, updateMovie)
mainRouter.delete('/movies/:id', deleteMovie)

module.exports = mainRouter