// const mysql = require("mysql2")
// require('dotenv').config();

// const connectionPool = mysql.createPool({
//     host        : process.env.DB_HOST,
//     user        : process.env.DB_USER,
//     password    : process.env.DB_PASSWORD,
//     database    : process.env.DB_NAME
// })

// connectionPool.getConnection(function(err){
//     if (err) {
//         throw err
//     }
// })

// // connectionPool.getConnection((err, connection) => {
// //     if (err) {
// //         console.error("❌ Database connection failed:", err.message)
// //         process.exit(1) // hentikan server kalau DB gagal connect
// //     } else {
// //         console.log("✅ Database connected successfully")
// //         connection.release()
// //     }
// // })

// module.exports = { connectionPool }