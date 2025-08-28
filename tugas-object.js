// -- SOAL 1 --

var buah = [
    {
        nama : "Nanas",
        warna : "Kuning",
        "ada bijinya" : "Tidak",
        harga : 9000,
    },
    {
        nama : "Jeruk",
        warna : "Oranye",
        "ada bijinya" : "Ada",
        harga : 8000,
    },
    {
        nama : "Semangka",
        warna : ["Hijau", "Merah"],
        "ada bijinya" : "Ada",
        harga : 10000,
    },
    {
        nama : "Pisang",
        warna : "Kuning",
        "ada bijinya" : "Tidak",
        harga : 5000,
    }
]

var buahFilter = buah.filter(function(item){
    return item["ada bijinya"] == "Tidak"
    // return item.warna.includes("Merah")
})
console.log(buahFilter)

// ---------------------------------------------------
// -- SOAL 2 --

function tambahDataFilm(nama, durasi, genre, tahun){
    var film = {}
    film.nama = nama
    film.durasi = durasi
    film.genre = genre
    film.tahun = tahun
    dataFilm.push(film)
}

var dataFilm = []

tambahDataFilm("LOTR", "2 jam", "action", "1999")
tambahDataFilm("avenger", "2 jam", "action", "2019")
tambahDataFilm("spiderman", "2 jam", "action", "2004")
tambahDataFilm("juon", "2 jam", "horror", "2004")
console.log(dataFilm)

// ---------------------------------------------------
// -- SOAL 3 --

var people = [
  {name: "John", job: "Programmer", gender: "male", age: 30},
  {name: "Sarah", job: "Model", gender: "female", age: 27},
  {name: "Jack", job: "Engineer", gender: "male", age: 25},
  {name: "Ellie", job: "Designer", gender: "female", age: 35},
  {name: "Danny", job: "Footballer", gender: "male", age: 30},
]

var peopleFilter = people.filter(function(item){
    return ((item.gender == "male") && (item.age > 29))
})
console.log(peopleFilter)

// ---------------------------------------------------
// -- SOAL 4 --

var people = [
  {name: "John", job: "Programmer", gender: "male", age: 30},
  {name: "Sarah", job: "Model", gender: "female", age: 27},
  {name: "Jack", job: "Engineer", gender: "male", age: 25},
  {name: "Ellie", job: "Designer", gender: "female", age: 35},
  {name: "Danny", job: "Footballer", gender: "male", age: 30},
]

var jumlah = 0
for (let i = 0; i < people.length; i++){
    jumlah = jumlah + people[i].age
}
// console.log(jumlah)
rata = jumlah/people.length
console.log("Rata-rata Umur =", rata, "tahun")

// ---------------------------------------------------
// -- SOAL 5 --

var people = [
  {name: "John", job: "Programmer", gender: "male", age: 30},
  {name: "Sarah", job: "Model", gender: "female", age: 27},
  {name: "Jack", job: "Engineer", gender: "male", age: 25},
  {name: "Ellie", job: "Designer", gender: "female", age: 35},
  {name: "Danny", job: "Footballer", gender: "male", age: 30},
]

people.sort((a, b) => a.age - b.age)

for (let i = 0; i < people.length; i++){
    console.log(i+1, "-", people[i].name)
}

// people.forEach(function(item, index){
//     console.log(index+1, "-", item.name)
// })

// ---------------------------------------------------
// -- SOAL 6 --

var phone = {
  name: "Samsung Galaxy Note 20",
  brand: "Samsung",
  colors: ["Black"],
  release: 2020
}

function addColors(warna) {
    phone.colors.push(warna)
}

addColors("Gold")
addColors("Silver")
addColors("Brown")
console.log(phone)