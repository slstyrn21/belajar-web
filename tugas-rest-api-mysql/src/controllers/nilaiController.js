const { req, res } = require('express')
const { connectionPool } = require('../config/database')

const aturIndeks = (nilai) => {
    if (nilai >= 0 && nilai <= 100) {
        if (nilai >= 80) {
            return 'A'
        } else if (nilai >= 70 && nilai < 80) {
            return 'B'
        } else if (nilai >= 60 && nilai < 70) {
            return 'C'
        } else if (nilai >= 50 && nilai < 60) {
            return 'D'
        }  else {
            return 'E'
        }
    } else {
        res.json("Wrong input data")
    }
}

const createNilai = (req, res) => {
    let {nama, mata_kuliah, nilai} = req.body
    
    let indeks = aturIndeks(nilai)
    
    let queryText = `INSERT INTO nilai_mahasiswa (nama, mata_kuliah, nilai, indeks_nilai, created_at, updated_at) VALUES ('${nama}', '${mata_kuliah}', ${nilai}, '${indeks}',  NOW(), NOW())`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        
        res.json("Nilai Mahasiswa was successfully created")
    })
}

const readNilai = (req, res) => {
    let queryText = "SELECT * FROM nilai_mahasiswa"

    connectionPool.query(queryText, (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

        // rows fetch
        let scores = data.map(el => {
            let { id, nama, mata_kuliah, nilai, indeks_nilai, created_at, updated_at } = el;
            let score = {}
            // let score = { id, nama, mata_kuliah, nilai, indeks_nilai, created_at, updated_at } -> kalau tidak di destructuring
            
            score.id = id;
            score.nama = nama;
            score.mata_kuliah = mata_kuliah;
            score.nilai = nilai;
            score.indeks_nilai = indeks_nilai;
            score.created_at = created_at;
            score.updated_at = updated_at;
            return score;
        });
        res.json(scores);
    });
}

const updateNilai = (req, res) => {
    let {nama, mata_kuliah, nilai} = req.body
    let {id} = req.params

    let indeks = aturIndeks(nilai)

    let queryText = `UPDATE nilai_mahasiswa SET nama='${nama}', mata_kuliah='${mata_kuliah}', nilai=${nilai}, indeks_nilai='${indeks}', updated_at=NOW() WHERE id=${id}`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        res.json("Nilai Mahasiswa was successfully updated")
    })
}

const deleteNilai = (req, res) => {
    let {id} = req.params
    let queryText = `DELETE FROM nilai_mahasiswa WHERE id=${id}`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        res.json("Nilai Mahasiswa was successfully deleted")
    })
}

module.exports = { createNilai, readNilai, updateNilai, deleteNilai }