const express = require('express')
const cors = require('cors')
const movieRouter = require('./src/routers/movieRouter')
const categoryRouter = require('./src/routers/categoryRouter')
// const {mainRouter, categoryRouter} = require('./src/routers') // alternatif lain
const app = express()
const port = 3000

var corsOptions = {
  origin: process.env.CORS_ALLOW_LIST.split(","),
  optionsSuccessStatus: 200
}
app.use(cors(corsOptions))

app.use(express.json())
app.use('/api', movieRouter)
app.use('/api', categoryRouter)

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})