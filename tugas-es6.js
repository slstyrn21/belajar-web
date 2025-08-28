// Tugas 1 : Arrow Function Luas dan Keliling Lingkaran gunakan let/const
console.log("------- >> Tugas 1 << ------")
// Function Biasa ES6
const luasLingkaran = (r) => {
    let phi = 22/7
    let rumus = phi*r*r
    console.log("Luas Lingkaran: ", rumus)
}
const kelilingLingkaran = (r) => {
    let phi = 22/7
    let rumus = 2*phi*r
    console.log("Keliling Lingkaran: ", rumus)
}

luasLingkaran(7)
kelilingLingkaran(7)

// First-Class Function ES6
const hitungLingkaran = (r) => {
    var pi = 22/7

    function luas(r) {
        return pi * r * r
    }

    function keliling(r) {
        return 2 * pi * r
    }

    console.log("Luas :", luas(r), "cm2")
    console.log("Keliling :", keliling(r), "cm2")
}
hitungLingkaran(7)

// Tugas 2 : Membuat function introduce sesuai ES6
console.log("\n------- >> Tugas 2 << ------")
const introduce = (...args) => { // rest parameter
    let [nama, umur, jk, job] = args; // destructuring arra
    if (jk=="Laki-Laki") {
        return `Pak ${nama} adalah seorang ${job} yang berusia ${umur} tahun`
    } else if (jk=="Perempuan") {
        return `Bu ${nama} adalah seorang ${job} yang berusia ${umur} tahun`
    }
}

const perkenalanJohn = introduce("john", "30", "Laki-Laki", "penulis")
console.log(perkenalanJohn)
const perkenalanSarah = introduce("sarah", "28", "Perempuan", "guru")
console.log(perkenalanSarah)

// Tugas 3 : ubah ke bentuk ES6
console.log("\n------- >> Tugas 3 << ------")
const newFunction = (firstName, lastName) => ({
    firstName,
    lastName,
    fullName(){
        console.log(`${firstName} ${lastName}`)
    }
})

console.log(newFunction("John", "Doe").firstName)
console.log(newFunction("Richard", "Roe").lastName)
newFunction("William", "Imoh").fullName()



// Tugas 4 : Destructing
console.log("\n------- >> Tugas 4 << ------")
let phone = {
   name: "Galaxy Note 20",
   brand: "Samsung",
   year: 2020,
   colors: ["Mystic Bronze", "Mystic White", "Mystic Black"]
}

let {name: phoneName, brand: phoneBrand, year, colors: newColor} = phone
let [colorBronze, , colorBlack] = newColor
// console.log(colors)

console.log(phoneBrand, phoneName, year, colorBlack, colorBronze)

// Tugas 5 : Spread Operator
console.log("\n------- >> Tugas 5 << ------")
let warna = ["biru", "merah", "kuning" , "hijau"]

let dataBukuTambahan= {
  penulis: "john doe",
  tahunTerbit: 2020 
}

let buku = {
  nama: "pemograman dasar",
  jumlahHalaman: 172,
  warnaSampul:["hitam"]
}

let {nama, jumlahHalaman, warnaSampul} = buku //pisahkan dulu pakai REST untuk ambil warna sampul dari buku

let updateWarna = [...warnaSampul, ...warna] //lalu gabungkan pakai SPREAD

buku = {
    ...buku,
    warnaSampul: updateWarna,
    ...dataBukuTambahan
} //gabungkan semuanya

console.log(buku)

// Tugas 6 : Mengisi data products
console.log("\n------- >> Tugas 6 << ------")
//buatlah fungsi
const addProducts = (produk, newProduk) => {
    let {name, products} = produk //pisahkan object samsung, name tidak dipakai bisa dihapus sih
    let updateProducts = [...products, ...newProduk] //gabungkan newProduk ke 'products' di dalam object samsung
    return {...produk, products: updateProducts} //gabungkan samsung dengan updateProducts
}

//soal
let samsung ={
    name: "Samsung",
    products :[
        {name: "Samsung Galaxy Note 10", colors: ["black", "gold", "silver"]},
        {name: "Samsung Galaxy Note 10s", colors: ["blue", "silver"]},
        {name: "Samsung Galaxy Note 20s", colors: ["white", "black"]}
    ]
 }

let newProducts = [
    {name: "Samsung Galaxy A52", colors: ["white", "black"]},
    {name: "Samsung Galaxy M52", colors: ["blue", "grey", "white"]}
]

samsung = addProducts(samsung, newProducts)

console.log(samsung)

// Tugas 7 : Konversi Object
console.log("\n------- >> Tugas 7 << ------")

const biodata = ([nama, domisili, umur]) => { //destructing array & arrow function
    return {nama, domisili, umur} //enhanced object literals
}

let data = ["Bondra", "Medan", 25]
console.log(biodata(data))

// Output
// { "nama" : "Bondra", "domisili": "Medan", "umur": 25 }

// Tugas 8 : Graduate
console.log("\n------- >> Tugas 8 << ------")

 const data1 = [
  { name: "Ahmad", class: "adonis"},
  { name: "Regi", class: "laravel"},
  { name: "Bondra", class: "adonis"},
  { name: "Iqbal", class: "vuejs" },
  { name: "Putri", class: "laravel" }
]

const data2 = [
  { name: "Yogi", class: "react"},
  { name: "Fikri", class: "agile"},
  { name: "Arief", class: "agile"}
]

const graduate = (data) => {
    var newData = [...data] //mengeluarkan semua 'data', tampung ke newData
    var newClass = {} //membuat object sementara untuk menampung class (masi kosong)

    newData.forEach(function(item){ //perulangan
        if(!newClass[item.class]){ //jika item.class=xxx tidak ada di dalam newClass
           newClass[item.class] = []  //masukkan ke array baru
        }
        newClass[item.class].push(item.name) //kalau class sudah ada, langsung masukkan 'nama' ke newClass
    })
    return newClass
}

// const graduate = (students) => {
//   return students.reduce((acc, { name, class: className }) => {
//     acc[className] = [...(acc[className] || []), name]
//     return acc
//   }, {});
// };

console.log(graduate(data1))
// Output
// {
//   "adonis": [ "Ahmad", "Bondra" ],
//   "laravel": [" Regi", "Putri"],
//   "vuejs": ["Iqbal"]
// }

console.log(graduate(data2))
// Output
// {
//   "react": ["Yogi"],
//   "agile": ["Fikri", "Arief"]
// }