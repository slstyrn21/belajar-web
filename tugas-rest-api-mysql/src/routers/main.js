const express = require('express')
const { createNilai, readNilai, updateNilai, deleteNilai } = require('../controllers/nilaiController')
const mainRouter = express.Router()

mainRouter.post('/nilai', createNilai)
mainRouter.get('/nilai', readNilai)
mainRouter.put('/nilai/:id', updateNilai)
mainRouter.delete('/nilai/:id', deleteNilai)

module.exports = mainRouter