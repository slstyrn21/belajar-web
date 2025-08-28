// ---------------------------------------------------
// Recursive : program menghitung mundur hingga angka 1
// function countDown(number){
//     console.log(number)

//     var newNumber = number - 1

//     if (newNumber > 0){
//         countDown(newNumber)
//     }
// }
// countDown(5)

// ---------------------------------------------------
// First-Class Function : program menghitung lingkaran
// function HitungLingkaran(radius) {
//     var pi = 22/7

//     function luas(r) {
//         return pi * r * r
//     }

//     function keliling(r) {
//         return 2 * pi * r
//     }

//     console.log("Luas :", luas(radius), "cm2")
//     console.log("Keliling :", keliling(radius), "cm2")
// }
// HitungLingkaran(7)

// ---------------------------------------------------
// Currying Function : program pertambahan
// function tambah (a){
//     return function tambah (b){
//         return a + b
//     }
// }

// console.log(tambah(2)(5))

// Contoh Function Biasa
/*function tambah (a, b){
    return a + b
}

console.log(tambah(2, 5))*/

// ---------------------------------------------------
// Contoh komputasi berat TANPA Currying Function

// function getGreeting() {
//     var x = 0
//     for (i=0; i < 1000000000; i++){
//         x += i
//     }
//     return "Selamat Pagi"
// }

// function say(callback, name) {
//     var greeting = callback()
//     console.log(greeting, name)
// }

// var users = ['Fuad','Hasan','Ismi','Budi','Azhar']

// users.map(function(user){
//     return say(getGreeting, user)
// })

// ---------------------------------------------------
// Contoh komputasi berat DENGAN Currying Function

function getGreeting() {
    var x = 0
    for (i=0; i < 1000000000; i++){
        x += i
    }
    return "Selamat Pagi"
}

function say(callback) {
    var greeting = callback()
    return function(name){
        console.log(greeting, name) 
    }
}

var users = ['Fuad','Hasan','Ismi','Budi','Azhar']
var sayGreeting = say(getGreeting)

users.map(function(user){
    return sayGreeting(user)
})