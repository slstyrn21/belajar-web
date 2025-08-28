
/* -- CONTOH OBJECT DG NESTED ARRAY --
var orang = {
    nama : "Kim Leehan",
    umur : 21,
    pekerjaan : "Idol",
    "hobi hobi": ["Dancing",["Jazz","Pop","Rock"],"Playing with Fishes"] //kalau key objeknya lebih dari 1 kata pakai " "
}
console.log(orang["hobi hobi"][2]) //kalau valuenya lebih dari 1 kata pakai []
console.log(orang["hobi hobi"][1][0]) //kalau valuenya nested array pakai [][]
*/

// -- CONTOH MULTI OBJECTS --
// var orang = 
// [
//     {
//         nama : "Kim Leehan",
//         umur : 21,
//         pekerjaan : "Rocker"
//     },
//     {
//         nama : "Han Taesan",
//         umur : 22,
//         pekerjaan : "Rocker"
//     },
//     {
//         nama : "Myung Jaehyun",
//         umur : 23,
//         pekerjaan : "Composer"
//     },
// ]

// -- CONTOH FOR --
// for (let i = 0; i < orang.length; i++){
//     console.log(i+1, ":", orang[i].nama)
// }

// -- CONTOH FOR EACH --
// orang.forEach(function(item, index){
//     console.log(index+1, ":", item.nama)
// })

// -- CONTOH MAP --
// var arrayNama = orang.map(function(item){
//     return item.nama
// })
// console.log(arrayNama)

// -- CONTOH FILTER --
// var filterOrang = orang.filter(function(item){
//     // return item.pekerjaan == "Rocker"
//     return item.umur >= 22
// })

// console.log(filterOrang)

// -- CONTOH OBJECT BARU --
// var siswa = [] // array
// var newObject = {} //temporary object

// newObject.id = 1
// newObject.nama = "Sulis"
// newObject.alamat = "Samarinda"

// console.log(newObject)
// siswa.push(newObject) //tambahkan isi objek ke dalam array siswa
// console.log(siswa)

// -- CONTOH LATIHAN OBJECT --
var angka = [10,25,16,7]

var jumlah = 0
for (let i = 0; i < angka.length; i++){
    jumlah = jumlah + angka[i]
}
console.log("Jumlah Angka =",  jumlah)