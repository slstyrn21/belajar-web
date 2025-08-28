// const { req, res } = require('express')

// // middlewares/validateMovie.js
// const validateMovie = (req, res, next) => {
//     const { title, year } = req.body;

//     if (!title || !year) { // (title === undefined || year === undefined)
//         return res.status(400).send("Title dan Year wajib diisi!");
//     }

//     // optional: validasi tahun harus angka
//     if (isNaN(year)) {
//         return res.status(400).send("Year harus berupa angka!");
//     }

//     next();
// };

// module.exports = validateMovie;