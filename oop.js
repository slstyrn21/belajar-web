// 1. Deklarasi Class : penamaan huruf depan besar
// class Car {
//     constructor(brand, factory) {
//         this.brand = brand // this -> untuk menunjuk property/method di class itu
//         this.factory = factory
//         this.sound = "honk! honk! vroom vroom"
//     }
// }

// 2. Deklarasi Class dg Variabel
// var Car = class {
//     constructor(brand, factory) {
//         this.brand = brand
//         this.factory = factory
//         this.sound = "honk! honk! vroom vroom"
//     }
// }

// var Car = class Car2 {
//     constructor(brand, factory) {
//         this.brand = brand
//         this.factory = factory
//         this.sound = "honk! honk! vroom vroom"
//     }
// }

// 3. Instance Class (membuat object dari class)

// class Car {
//     constructor(brand, factory) {
//         this.brand = brand // this -> untuk menunjuk property/method di class itu
//         this.factory = factory
//         this.sound = "honk! honk! vroom vroom"
//     }
// }
// instance class
// var innova = new Car("Innova", "Toyota") //declare object
// console.log(innova)

// 4. Method

// class Car {
//     constructor(brand) {
//         this.nama = brand //boleh nama apapun untuk simpan var spt key pada object
//         this.pabrik = factory
//         this.klakson = "honk! honk! vroom vroom"
//     }
//     present(name) { //method
//         return "Saya" + name + ", memiliki mobil " + this.nama + "dari pabrik" + this.pabrik + "dengan suara" + this.klakson
//     }
// }

// myCar = new Car("Ford")
// console.log(myCar.present("Sulis"))

// 5. Getter dan Setter
// Getter -> mengambil nilai dari properti (baca data), LIHAT NILAI
// Setter -> mengubah/menulis nilai (tulis data), UBAH NILAI

// let orang = {
//     nama: "Budi",
//     _umur: 20, // pakai _ untuk tanda "private"

//     get umur() {
//         return this._umur
//     },

//     set umur(value) {
//         if (value < 0) {
//             console.log("Umur tidak boleh negatif!")
//         } else {
//             this._umur = value
//         }
//     }
// }

// console.log(orang.umur)  // pakai getter → 20
// orang.umur = -5          // pakai setter → "Umur tidak boleh negatif!"
// orang.umur = 25          // setter mengizinkan
// console.log(orang.umur)  // getter → 25

// Contoh di Modul
// class Car {
//     constructor(brand) {
//         this._carname = brand //private _
//     }
//     get carname() { //ambil data
//         return this._carname
//     }
//     set carname(x) {
//         this._carname = x
//     }
// }

// myCar = new Car("Ford")
// myCar.carname = "Volvo"
// console.log(myCar.carname)

// 6. Static Method

// class Car {
//     constructor(brand) {
//         this.carname = brand //private _
//     }
//     static hello() {
//         return "Hello!"
//     }
// }

// myCar = new Car("Ford")
// // memanggil hello() pada class Car:
// console.log(Car.hello()) // kalau static yg dipanggil nama Class nya
// // kalau present, gapake static bisa nama var . present()

// 7. Inheritance

class Orang {
    constructor(nama){
        this.nama = nama
    }
}

class Guru extends Orang {
    constructor(nama, jabatan) {
        super(nama)
        this.jabatan = jabatan
    }
}
var teacher = new Guru("Woonhak", "Guru Olahraga")
console.log(teacher)