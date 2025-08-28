// // Soal 1 : Hitung Luas & Keliling Bangun Datar Persegi & Persegi Panjang
console.log("------- >> BANGUN DATAR << ------")

function HitungPersegi(sisi) {
    function luas(s) {
        return s * s
    }

    function keliling(s) {
        return 4 * s
    }

    console.log("Luas :", luas(sisi), "cm2")
    console.log("Keliling :", keliling(sisi), "cm2")
}

function HitungPersegiPanjang(panjang, lebar) {
    function luas(p, l) {
        return p * l
    }

    function keliling(p, l) {
        return 2 * (p+l)
    }

    console.log("Luas :", luas(panjang, lebar), "cm2")
    console.log("Keliling :", keliling(panjang, lebar), "cm2")
}

console.log("PERSEGI")
HitungPersegi(8)
console.log("PERSEGI PANJANG")
HitungPersegiPanjang(12, 7)

console.log(" ")

// // Soal 2 : Hitung Volume & Luas Permukaan Bangun Ruang Kubus & Balok
console.log("------- >> BANGUN RUANG << ------")

function HitungKubus(sisi) {
    function volume(s) {
        return s * s * s
    }

    function luasPermukaan(s) {
        return 6 * (s*s)
    }

    console.log("Volume :", volume(sisi), "cm3")
    console.log("Luas Permukaan :", luasPermukaan(sisi), "cm3")
}

function HitungBalok(panjang, lebar, tinggi) {
    function volume(p, l, t) {
        return p * l * t
    }

    function luasPermukaan(p, l, t) {
        return 2 * ((p*l)+(p*t)+(l*t))
    }

    console.log("Volume :", volume(panjang, lebar, tinggi), "cm3")
    console.log("Luas Permukaan :", luasPermukaan(panjang, lebar, tinggi), "cm3")
}

console.log("KUBUS")
HitungKubus(8)
console.log("BALOK")
HitungBalok(12, 7, 5)

console.log(" ")

// // Soal 3 : urutkan data based on Umur, munculkan nama saja
console.log("------- >> RECRUSIVE PEOPLE << ------")

var people = [
  {name: "John", job: "Programmer", gender: "male", age: 30},
  {name: "Sarah", job: "Model", gender: "female", age: 27},
  {name: "Jack", job: "Engineer", gender: "male", age: 25},
  {name: "Ellie", job: "Designer", gender: "female", age: 35},
  {name: "Danny", job: "Footballer", gender: "male", age: 30},
]

people.sort((a, b) => a.age - b.age);

// Recursive function print name
function callName(orang, i=0) {
    if (i < orang.length) {
        console.log(i+1, "-", orang[i].name);
        callName(orang, i + 1);
    }
}

callName(people);

console.log(" ")

// Soal 4 : filter, urutkan data, tampilkan yang black saja
console.log("------- >> RECRUSIVE PHONE << ------")

var phones=[
  {name: "Samsung Galaxy A52", brand: "Samsung", year: 2021, colors: ["black", "white"]},
  {name: "Redmi Note 10 Pro", brand: "Xiaomi", year: 2021, colors: ["white", "blue"]},
  {name: "Redmi Note 9 Pro", brand: "Xiaomi", year: 2020, colors: ["white", "blue", "black"]},
  {name: "Iphone 12", brand: "Apple", year: 2020, colors: ["silver", "gold"]},
  {name: "Iphone 11", brand: "Apple", year: 2019, colors: ["gold", "black", "silver"]},
]

phones.sort((a, b) => a.year - b.year);

var phoneFilter = phones.filter(function(item){
    return (item.colors.includes("black"))
})

// Recursive function print phone name & colors
function callPhones(hape, i=0) {
    if (i < hape.length) {
        console.log(`${i+1}. ${hape[i].name}, colors available : ${hape[i].colors}`);
        callPhones(hape, i + 1);
    }
}

callPhones(phoneFilter);