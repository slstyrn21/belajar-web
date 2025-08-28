// // FOR
// console.log("--LOOPING FOR PERTAMA--")
// for (let i = 1; i <= 10; i+=1) {
//     console.log("Nomor Urut Ke - ", i)
// }

// console.log("--LOOPING FOR KEDUA--")
// for (let i = 10; i >= 1; i-=1) {
//     console.log("Hitung Mundur : ", i)
// }

// console.log("--LOOPING FOR KETIGA--")
// for (let i = 2; i <= 20; i+=2) {
//     console.log(i, "- I Love Coding")
// }

// console.log("--LOOPING FOR KEEMPAT--")
// for (let i = 20; i >= 2; i-=2) {
//     console.log(i, "- I will become a developer")
// }

// // WHILE
// console.log("--LOOPING WHILE PERTAMA--")
// i = 1
// while (i<=10) {
//     console.log("Nomor Urut Ke - ", i)
//     i++
// }

// console.log("--LOOPING WHILE KEDUA--")
// i = 10
// while (i>=1) {
//     console.log("Hitung Mundur : ", i)
//     i--
// }

// console.log("--LOOPING WHILE KETIGA--")
// i = 2
// while (i<=20) {
//     console.log(i, "- I Love Coding")
//     i+=2
// }

// console.log("--LOOPING WHILE KEEMPAT--")
// i = 20
// while (i>=2) {
//     console.log(i, "- I will become a developer")
//     i-=2
// }

// CONTOH LATIHAN LOOPING IF ELSE
// console.log("Looping dg IF...ELSE")

// for (let i=1; i <= 20; i++){
//     if (i%2 == 0) {
//     console.log(i, "- Angka Genap")
//     } else if (i%2 == 1) {
//         console.log(i, "- Angka Ganjil")
//     } else {
//         console.log("Error")
//     }
// }

// CONTOH LATIHAN LOOPING ARRAY
var namaPeserta = []
console.log("-- DAFTAR PESERTA PELATIHAN WEB --")
namaPeserta.push("Febri","Bagus","Tirta","Azra","Surya","Ragil","Norpa","Nanto","Ariq","Irfan","Deni","Rivat","Sulis","Sindi","Serly","Tita")

for (let i=0; i < namaPeserta.length; i++){
    console.log(i+1, ":", namaPeserta[i])
}