var readBooks = require('./callback.js')
 
var books = [
    {name: 'LOTR', timeSpent: 3000}, 
    {name: 'Fidas', timeSpent: 2000}, 
    {name: 'Kalkulus', timeSpent: 4000},
    {name: 'komik', timeSpent: 1000}
]

// Tulis code untuk memanggil function readBooks di sini
function executeReadBooks(time, book){
    readBooks(time, book[0], function(sisaWaktu){
        book.shift()
        if (book.length > 0){
            executeReadBooks(sisaWaktu, book)
        }
    })
}
executeReadBooks(10000, books)

// cara lain

// var i = 0; // index buku

// function startReading(sisaWaktu) {
//     // jika masih ada buku dan masih ada waktu
//     if (i < books.length && sisaWaktu > 0) {
//         readBooks(sisaWaktu, books[i], startReading);
//         i++;
//     }
// }

// // Mulai membaca dengan 10000 ms = 10 s
// startReading(10000);

