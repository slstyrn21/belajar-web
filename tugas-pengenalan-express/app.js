const express = require('express')
const app = express()
const port = 3000
app.use(express.json())

// SOAL 1
let phi = Math.PI

let luas = (r) => phi * r * r
let keliling = (r) => 2 * phi * r
let volume = (r, t) => phi * r * r * t

const paramsCheck = (req, res, next) => {
  let jari = req.query.jari || req.params.r
  let tinggi = req.query.tinggi || req.params.t

  if (isNaN(jari) || isNaN(tinggi)) {
    res.status(400).send("Jari-jari dan tinggi yang diinputkan bukan Angka")
  } else {
    next()
  }
}

const getLingkaranTabung = (req, res) => {
  let jari = parseFloat(req.query.jari || req.params.r)
  let tinggi = parseFloat(req.query.tinggi || req.params.t)

  const luasLingkaran = luas(jari)
  const kelilingLingkaran = keliling(jari)
  const volumeTabung = volume(jari, tinggi)

  res.status(200).send(
    `Jari-jari : ${jari}, tinggi : ${tinggi}, volume : ${volumeTabung.toFixed(2)}, luas alas tabung : ${luasLingkaran.toFixed(2)}, keliling alas tabung : ${kelilingLingkaran.toFixed(2)}`
  )
}

// SOAL 2
let dataOrang = [
  {id: 1, name: "John", umur: 30, pekerjaan: "Penulis", jenisKelamin: "L"},
  {id: 4, name: "Benzema", umur: 34, pekerjaan: "Pemain Bola", jenisKelamin: "L"},
  {id: 5, name: "Sarah", umur: 27, pekerjaan: "Model", jenisKelamin: "P"},
  {id: 9, name: "Shohei Ohtani", umur: 28, pekerjaan: "Pemain Baseball", jenisKelamin: "L"},
  {id: 11, name: "Maria Sharapova", umur: 35, pekerjaan: "Petenis", jenisKelamin: "P"}
]

const getDataOrang = (req, res) => {
  let { umur, gender } = req.query;

  let hasil = dataOrang;

  if (umur && gender) {
    umur = parseInt(umur);
    hasil = hasil.filter(person => 
      person.umur >= umur && person.jenisKelamin.toLowerCase() === gender.toLowerCase()
    );
  }

  let output = hasil.map((person, i) => {
    return `${i + 1}. ${person.name} - Pekerjaan: ${person.pekerjaan} - Umur: ${person.umur} Tahun`;
  }).join("\n");

  if (!output) {
    return res.send("Data tidak ditemukan.");
  }

  res.send(output);
}

const getDataOrangById = (req, res) => { // ambil ID dari object untuk path params
  let {id} = req.params 
  let result = dataOrang.find((item) => item.id === Number(id))

  // Pak John adalah seorang Penulis yang berusia 30 tahun
  if (!result) {
    return res.send("Maaf data tidak ditemukan.");
  }

  let sapaan = result.jenisKelamin === 'L' ? "Pak" : "Bu"

  const output = `${sapaan} ${result.name} adalah seorang ${result.pekerjaan} yang berusia ${result.umur} Tahun`
  
  res.send(output)
}

app.get('/lingkaran-tabung', paramsCheck, getLingkaranTabung)
app.get('/lingkaran-tabung/:r/:t', paramsCheck, getLingkaranTabung)
app.get('/data-orang', getDataOrang)
app.get('/data-orang/:id', getDataOrangById)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})