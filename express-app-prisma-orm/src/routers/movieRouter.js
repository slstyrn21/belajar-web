const express = require('express')
const { createMovie, getMovie, getMovieID, updateMovie, deleteMovie } = require('../controllers/movieController')
const movieRouter = express.Router()

movieRouter.post('/movies', createMovie)
movieRouter.get('/movies', getMovie)
movieRouter.get('/movies/:id', getMovieID);
movieRouter.put('/movies/:id', updateMovie);
movieRouter.delete('/movies/:id', deleteMovie);

module.exports = movieRouter