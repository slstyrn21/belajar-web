const express = require('express')
const cors = require('cors')
const authRouter = require('./src/routers/authRouter') // const {mainRouter, categoryRouter, movieRouter} = require('./src/routers') // alternatif lain
const categoryRouter = require('./src/routers/categoryRouter')
const movieRouter = require('./src/routers/movieRouter')
const app = express()
const port = 3000
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

var corsOptions = {
  origin: process.env.CORS_ALLOW_LIST.split(","),
  optionsSuccessStatus: 200
}
app.use(cors(corsOptions))

app.use(express.json())
app.use('/auth', authRouter)
app.use('/api', categoryRouter)
app.use('/api', movieRouter)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})