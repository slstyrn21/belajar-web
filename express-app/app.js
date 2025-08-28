// app.METHOD(PATH, HANDLER) : usually used methods -> GET, POST, PUT, DELETE, PATCH
// '/' -> PATH (folder root/utama), req : request, res : response -> HANDLER

const express = require('express')
const app = express()
// const port = 3000
const port = 8080

// app.use(express.static('public'))
app.use(express.json())

// middleware -> + parameter next untuk melanjutkan ke fungsi berikutnya
const logMiddleware = (req, res, next) => {
  console.log("Ini dari middleware log....")
  next()
}

const getText = (req, res) => {
  res.status(200).json({text: "this is text"})
}

app.get('/text', logMiddleware, getText)

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

const tokenCheck = (req, res, next) => {
  let {token} = req.query

  if (token !== '12345'){
    res.status(400).send("Token tidak tersedia atau salah")
  } else {
    next()
  }
}

const getMovie = (req, res) => {
  res.status(200).send('<h1>Anda berhasil mengakses fungsi GetMovie() </h1>')
}

app.get('/', tokenCheck, getMovie)

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

const basicAuth = (req, res, next) => {
  var authheader = req.headers.authorization;
  console.log(authheader)

  if (!authheader) {
    var err = "You are not authenticated!"
    res.setHeader('WWW-Authenticate', 'Basic')
    err.status = 401
    return next(err)
  }

  var auth = new Buffer.from(authheader.split(' ')[1], 'base64').toString().split(':')
  var user = auth[0]
  var pass = auth[1]

  if (user == 'admin' && pass == 'admin') {
    // if authorized user
    next()
  } else {
    var err = "You are not authenticated!"
    res.setHeader('WWW-Authenticate', 'Basic')
    err.status = 401;
    return next(err);
    // return res.status(401).send("You are not authenticated!");
  }
}

const getUser = (req, res) => {
  res.status(200).send('<h1>Anda adalah ADMIN </h1>')
}

app.get('/auth', basicAuth, getUser)

// tambahkan error handler agar tidak error di log
app.use((err, req, res, next) => {
  res.status(err.status || 500).send(err.message);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

let footballers = [
  { id : 3, name : "Jay Idzes" },
  { id : 5, name : "Arhan" },
  { id : 7, name : "Bambang Pamungkas" },
  { id : 9, name : "Kevin Diks" }
]

let movies = [
 { id: 1, title: "Spider-Man", year: 2002},
 { id: 2, title: "John Wick", year: 2014},
 { id: 3, title: "The Avengers", year: 2012},
 { id: 4, title: "Logan", year: 2017},
]

const getFootballers = (req, res) => { //variabel getFootballers : ambil nama
  let result = ""
  let {name} = req.query
  // console.log(name)

  if(name === undefined) {
    name = ""
  }
  
  for (i = 0; i < footballers.length; i++){
    if (footballers[i].name.toLowerCase().includes(name.toLowerCase())) {
      result += `${i+1}. ${footballers[i].name}<br>`
    }
  }

  if (!result){
    return res.send("Footballers is not found")
  }

  res.send(result)
}

const getFootballersById = (req, res) => { // ambil ID dari object untuk path params
  let {id} = req.params 
  let result = footballers.find((item) => item.id === Number(id))
  res.send(result.name)
}

const getMovies = (req, res) => {
  let result = ""
  let {title} = req.query
  // console.log(title)

  if(title === undefined) {
    title = ""
  }
  
  for (i = 0; i < movies.length; i++){
    if (movies[i].title.toLowerCase().includes(title.toLowerCase())) {
      result += `${i+1}. ${movies[i].title} - ${movies[i].year}<br>`
    }
  }

  if (!result){
    return res.send("Movies is not found")
  }

  res.send(result)
}

const getMoviesById = (req, res) => { // ambil ID dari object untuk path
  let {id} = req.params 
  let result = movies.find((item) => item.id === Number(id))
  res.send(result.title)
}

app.get('/', (req, res) => {
  res.send('Hello World This is Boynextdoor!')
})

app.get('/footballers', getFootballers) // masukkan function handler ke variabel getFootballers
app.get('/footballers/:id', getFootballersById)
app.get('/movies', getMovies)
app.get('/movies/:id', getMoviesById)
// app.get('/auth', basicAuth, getMovies)


// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

  // let result = footballers.find((item) => item.name.toLowerCase().includes(name.toLowerCase()))

  // if (!result) {
  //   return res.send("Footballers is not found")
  //     // for (i = 0; i < footballers.length; i++){
  //     //   result += `${i+1}. ${footballers[i].name}<br>`
  //     //   res.send(result)
  //     // }
  // } else {
  //   // result = footballers.find((item) => item.name == name)
  //   // let result = footballers.find((item) => item.name.toLowerCase() === name.toLowerCase())
  //   res.send(result.name)
  // }
