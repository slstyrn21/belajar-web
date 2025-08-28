// let hour = 25;

// if (hour <= 0){
//     console.log("Jam Salah!");
// } else if (hour < 12) {
//     console.log("Selamat Pagiy!");
// } else if (hour < 16) {
//     console.log("Selamat Siank!");
// } else if (hour <= 24) {
//     console.log("Selamat Malam!");
// } else {
//     console.log("Jam Salah!");
// }

// var mood = "baik"
// var cuaca = "mendung"

// if (mood == "baik" && cuaca == "cerah") {
//     console.log("in a good mood!")
// } else if (mood == "buruk") {
//     console.log("in a BAAAAD MOOOOOD!")
// } else {
//     console.log("idk my feeling")
// }

// var minimarket = "open"
// var telur = "sold"
// var buah = "soldd"

// if (minimarket == "open") {
//     console.log("Minimarket sedang buka")
//     if (telur == "sold" && buah == "sold") {
//         console.log("Maaf, stok kami tidak lengkap")
//     } else if (telur == "ready" && buah == "ready") {
//         console.log("Yeay, stok kami lengkap")
//     } else if (telur == "sold") {
//         console.log("Stok telur ada")
//     } else if (buah == "sold") {
//         console.log("Stok buah ada")
//     } else {
//         console.log("Inputan Anda Salah!")
//     }
// } else {
//     console.log("Minimarket sedang tutup")
// }

/*
// SOAL LATIHAN
var nilai = 65;

if (nilai >= 80 && nilai <= 100) {
    console.log("Indeks A")
} else if (nilai >= 70 && nilai < 80) {
    console.log("Indeks B")
} else if (nilai >= 60 && nilai < 70) {
    console.log("Indeks C")
} else if (nilai >= 50 && nilai < 60) {
    console.log("Indeks D")
} else if (nilai >= 0 && nilai < 50) {
    console.log("Indeks E")
} else {
    console.log("Out of Index")
}
*/
/*
// Switch - Case
var nomor = 4;

switch(nomor) {
    case 1:
        console.log("Senin")
        break
    case 2:
        console.log("Selasa")
        break
    case 3:
        console.log("Rabu")
        break
    case 4:
        console.log("Kamis")
        break
    case 5:
        console.log("Jumat")
        break
    case 6:
        console.log("Sabtu")
        break
    case 7:
        console.log("Minggu")
        break
    default:
        console.log("Inputan tidak sesuai")
        break
}
*/

// SOAL LATIHAN SWITCH CASE

var tanggal = 20
var bulan = 10
var tahun = 2004

switch (bulan) {
    case 1:
        bulan = "Januari"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 2:
        bulan = "Februari"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 3:
        bulan = "Maret"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 4:
        bulan = "April"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 5:
        bulan = "Mei"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 6:
        bulan = "Juni"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 7:
        bulan = "Juli"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 8:
        bulan = "Agustus"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 9:
        bulan = "September"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 10:
        bulan = "Oktober"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 11:
        bulan = "November"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    case 12:
        bulan = "Desember"
        console.log(`${tanggal} ${bulan} ${tahun}`)
        break
    default:
        console.log('Bulan Salah')
        break
}

console.log("IF...ELSE")

var bilangan = 10

if (bilangan%2 == 0) {
    console.log("Bilangan Genap")
} else if (bilangan%2 == 1) {
    console.log("Bilangan Ganjil")
} else {
    console.log("Anda Tidak Memasukkan Angka")
}