var readBooksPromise = require('./promise.js')
 
var books = [
    {name: 'LOTR', timeSpent: 3000}, 
    {name: 'Fidas', timeSpent: 2000}, 
    {name: 'Kalkulus', timeSpent: 4000}
]
 
// Lanjutkan code untuk menjalankan function readBooksPromise
function executeReadBooksPromise(time, book){
    readBooksPromise(time, book[0])
    .then(function(res){
        book.shift()
        if(book.length > 0){
            executeReadBooksPromise(res, book)
        }
    }) .catch(function(err) {
        console.log("Waktu saya sisa " + err)
    })
}
executeReadBooksPromise(10000, books)

// cara 1

// let waktu = 10000; // waktu awal baca
// let promise = Promise.resolve(waktu); // mulai dengan Promise yang langsung "terpenuhi" dg nilai waktu

// for (let i = 0; i < books.length; i++) {
//     promise = promise.then((sisa) => readBooksPromise(sisa, books[i]));
// }

// promise.catch((sisa) => {
//     console.log("Selesai, sisa waktu: " + sisa);
// });

// cara 2

// async function mulaiBaca() {
//     let waktu = 10000;

//     for (const book of books) {
//         try {
//             waktu = await readBooksPromise(waktu, book);
//         } catch (sisa) {
//             console.log("Selesai, sisa waktu: " + sisa);
//             break;
//         }
//     }
// }

// mulaiBaca();

