const express = require('express')
const cors = require('cors')
const authRouter = require('./src/routers/authRouter')
const categoryRouter = require('./src/routers/categoryRouter')
const movieRouter = require('./src/routers/movieRouter')
// const {mainRouter, categoryRouter} = require('./src/routers') // alternatif lain
const app = express()
const port = 3000

var corsOptions = {
  origin: process.env.CORS_ALLOW_LIST.split(","),
  optionsSuccessStatus: 200
}
app.use(cors(corsOptions))

app.use(express.json())
app.use('/auth', authRouter)
app.use('/api', categoryRouter)
app.use('/api', movieRouter)

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})