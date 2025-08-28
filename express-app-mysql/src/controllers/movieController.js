const { req, res } = require('express')
const { connectionPool } = require('../config/database')

const createMovie = (req, res) => {
    let {title, year} = req.body
    let queryText = `INSERT INTO movies (title, year, created_at, updated_at) VALUES ('${title}', ${year}, NOW(), NOW())`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        res.json("Movie was successfully created")
    })
}

const readMovie = (req, res) => {
    let queryText = "SELECT * FROM movies"

    connectionPool.query(queryText, (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

        // rows fetch
        let movies = data.map(el => {
            let { id, title, year, created_at, updated_at } = el;
            let movie = {}
            movie.id = id;
            movie.title = title;
            movie.year = year;
            movie.created_at = created_at;
            movie.updated_at = updated_at;
            return movie;
        });
        res.json(movies);
    });
}

const updateMovie = (req, res) => {
    let {title, year} = req.body
    let {id} = req.params
    let queryText = `UPDATE movies SET title='${title}', year=${year}, updated_at=NOW() WHERE id=${id}`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        res.json("Movie was successfully updated")
    })
}

const deleteMovie = (req, res) => {
    let {id} = req.params
    let queryText = `DELETE FROM movies WHERE id=${id}`

    connectionPool.query(queryText, (err, data) => {
        if(err) {
            console.log(err)
            return
        }
        res.json("Movie was successfully deleted")
    })
}

module.exports = { createMovie, readMovie, updateMovie, deleteMovie }