/*
const peserta = ["Tirta", "Ragil", "Deni", "Serly"]

// Length -> Menghitung panjang array
console.log("Panjang Array : " + peserta.length)

// Push -> Menambahkan 1 data di paling akhir array
peserta.push("Tri")
console.log("Array Push : " + peserta)

// Pop -> Menghapus 1 data di paling akhir
peserta.pop()
console.log("Array Pop : " + peserta[4])

// Unshift -> Menambah 1 data di paling awal / index 0
console.log("Array Before Unshift : " + peserta[0])
peserta.unshift("Sulis")
console.log("Array After Unshift : " + peserta[0])

// Shift -> Menghapus 1 data di paling awal / index 0
console.log("Array Before Shift : " + peserta[0])
peserta.shift()
console.log("Array After Shift : " + peserta[0])

// Join -> Menggabungkan dengan pembatas
let joined = peserta.join("-")
console.log("Array Join : " + joined)

// Split


// Sort -> Mengurutkan
peserta.sort()
console.log("Sorting Array : " + peserta)
// let sorting = peserta.sort()
// console.log("Sorting Array : " + sorting)

// Reverse -> Mengembalikan Urutan
peserta.reverse()
console.log("Reverse Array : " + peserta)

// Slice -> Memotong array
let sliced = peserta.slice(1,3)
console.log("Slice Array : " + sliced)

// Splice -> menghapus, mengganti, menyisipkan data (start index, count deleted array, "isi data sisipan"), kalau gak mau disisipkan, bisa gapake stringnya
console.log("Splice Array Before : " + peserta)
peserta.splice(2, 0, "Sulis")
console.log("Splice Array After : " + peserta)

// Edit Element
console.log("Edit Array Before : " + peserta)
peserta[2] = "Sindi"
console.log("Edit Array After : " + peserta)

/*
const dataPeserta = ["Sulistyorini", "Perempuan", "Programmer", "17"]
console.log(`Halo, Nama saya ${dataPeserta[0]}. Saya ${dataPeserta[1]} berusia ${dataPeserta[3]} tahun. Pekerjaan saya adalah ${dataPeserta[2]}.`)
*/

var namaPeserta = []
console.log("Array Sebelum : ", namaPeserta)
namaPeserta.push("Febri","Bagus","Tirta","Azra","Surya","Ragil","Norpa","Nanto","Ariq","Irfan","Deni","Rivat","Sulis","Sindi","Serly","Tita")
// namaPeserta.push("Febri")
// namaPeserta.push("Bagus")
// namaPeserta.push("Tirta")
// namaPeserta.push("Azra")
// namaPeserta.push("Surya")
// namaPeserta.push("Ragil")
// namaPeserta.push("Norpa")
// namaPeserta.push("Nanto")
// namaPeserta.push("Ariq")
// namaPeserta.push("Irfan")
// namaPeserta.push("Deni")
// namaPeserta.push("Rivat")
// namaPeserta.push("Sulis")
// namaPeserta.push("Sindi")
// namaPeserta.push("Serly")
// namaPeserta.push("Tita")
console.log("Array Setelah : ", namaPeserta)