const express = require('express')
const { createMovie, getMovie, getMovieID, updateMovie, deleteMovie } = require('../controllers/movieController')
const authenticateJWT = require('../middlewares/authMiddleware')
const { validationBodyMovies } = require('../middlewares/validation')
const movieRouter = express.Router()

movieRouter.post('/movies', authenticateJWT, validationBodyMovies, createMovie)
movieRouter.get('/movies', getMovie)
movieRouter.get('/movies/:id', getMovieID);
movieRouter.put('/movies/:id', authenticateJWT, validationBodyMovies, updateMovie);
movieRouter.delete('/movies/:id', authenticateJWT, deleteMovie);

module.exports = movieRouter