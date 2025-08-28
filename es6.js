// 1. Let - Const => kalau pake let, value pada variable di dalam function tidak ikut terganti jika ditampilkan di luar function. sedangkan var terganti. dan const akan error jika nama variablenya duplicate.
let nama = "john"
console.log(nama)

if(true){
    let nama = "Doe"
    console.log(nama)
}

console.log(nama)

// 2. Arrow functions
// const myFunc = () => {}
const halo = function sayHello(nama){
    console.log("Hallooooooo "+nama)
}
const sayHai = (nama) => {
    console.log("Haiiii "+nama)
}

halo("Leehan");
sayHai("Taesan");

let umur = [5,6,1,23,4]

umur.sort((a,b) => a - b)

// Jabarannya !!
// umur.sort(function(a,b){
//     return a - b
// })

console.log(umur)

// 3. Default parameter
// defaultnya yang ada di parameter, kalau pas dipanggil () kosong aja, yang diambil datanya dari default itu. tapi kalau ada isi valuenya, diambil yg value.
//contoh 1
const sapaan = function sayHello(nama = "Kamu"){
    console.log("Hello", nama)
}

sapaan()
sapaan("Sulis")

//contoh 2
function testing(nama, umur=10){
    console.log(`Nama Saya ${nama} Umur Saya ${umur} Tahun`)
}

testing("pribadi", 20)

// 4. Template Literal
// using backtic `` supaya bisa menggunakan "" dan '' sekaligus di dalamnya
// let result = `this "is" ${word}`

// 5. Enhanced object literals = menyederhanakan sebuah object. biasanya tulis property dan value, tapi jika ada kondisi nama properti = value, tuliskan propertynya saja.
let namaDepan = "john"
let nam = "john"
/*OLD
let orang = {
    nam = nam,
    umur = umur
}*/
let orang = {
    nam, //biasanya nam = nam untuk deklarasi
    umur: 27
}
console.log(orang)

let person = {
    nama: "Sulis",

    /*
    sayHelloOld: function {
        console.log("Halo dari" + this.name)
    }
    */

    sayHellow() {
        console.log("Halo dari" + this.name)
    }
}

person.sayHellow(); // cara manggilnya namaObject.namaFunction()

// contoh lengkap
let type = "car";
let brand = "Toyota";
let speed = 120;

let vehicle = {
  type,         // shorthand property
  brand,        // shorthand property
  speed,        // shorthand property
  [type + "Name"]: brand, // computed property
  drive() {     // method shorthand : function dalam objek -> method
    console.log(`${this.brand} berjalan dengan kecepatan ${this.speed} km/jam`);
  }
};

console.log(vehicle);
// { type: 'car', brand: 'Toyota', speed: 120, carName: 'Toyota' }

vehicle.drive(); // Toyota berjalan dengan kecepatan 120 km/jam

// 6. Destructuring : mengambil nilai dari array/object lalu disimpan ke var

// contoh 1
/* biasa
const colors = ["red", "green", "blue"];

let first = colors[0]; -> using index for each
let second = colors[1];
let third = colors[2];

console.log(first, second, third); */

// dengan destructing
const colors = ["red", "green", "blue"];
let [first, second, third] = colors; //penulisan
console.log(first, second, third);

// destruct dengan skip nilai
const numbers = [1, 2, 3];
let [first1, , third1] = numbers; // skip nilai
console.log(first1, third1); // 1 3

// dengan default value
const fruits = ["apple"];
let [a, b = "banana"] = fruits; //default value
console.log(a, b); // apple banana

// destruct object
/* biasa
const person = { name: "Budi", age: 25 };

let name = person.name;
let age = person.age;

console.log(name, age); // Budi 25 */
// dg destructing
const person1 = { name: "Budi", age: 25 };
let { name1, age } = person1;
console.log(name1, age); // Budi 25

// Ganti nama variabel
const person2 = { name: "Siti", age: 30 };
let { name: fullName, age: years } = person2;
console.log(fullName, years); // Siti 30

// default value
const person3 = { name3: "Andi" };
let { name3, age3 = 20 } = person3;
console.log(name3, age3); // Andi 20

const users = [
  { name: "Budi", age: 25 },
  { name: "Siti", age: 30 }
];

let [{ name: firstName, age: firstAge }, { age: secondAge }] = users;

console.log(firstName);  // Budi
console.log(firstAge); // 25
console.log(secondAge);  // 30

var person4 = { name4: "Lina", age4: 22 };
// var name4 = person.name4;
// var age4 = person.age4;

// console.log(name4, age4);

let {name4, age4} = person4;
console.log(name4, age4);

/*
let number = [1,2,3]
let doubled = numbers.map(num => num * 2)
*/

// 7. Rest Parameter (...); menggabungkan sisa argumen -> menjadi array, hanya boleh 1 di fungsi dan di akhir!
function sum(...numbers) { //rest parameter ...
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));     // 6
console.log(sum(4, 5, 6, 7));  // 22

//contoh 2
/*
function introduce(firstName, ...hobbies) { // ditaruh diakhir
  console.log(`Nama: ${firstName}`);
  console.log(`Hobi: {$hobbies.join(", ")}`);
}

introduce("Budi", "membaca", "berenang", "coding"); // yang masuk ke hobbies adalah semua parameter setelah firstName
// Nama: Budi
// Hobi: membaca, berenang, coding
*/

// 8. Spread Operator (...); menyebarkan isi array/object
/*
// contoh 1
let numbers = [1, 2, 3];
console.log(...numbers); // 1 2 3

let moreNumbers = [0, ...numbers, 4];
console.log(moreNumbers); // [0, 1, 2, 3, 4]

// contoh 2
let person = { name: "Siti", age: 25 };
let personWithCity = { ...person, city: "Jakarta" };

console.log(personWithCity);
// { name: 'Siti', age: 25, city: 'Jakarta' }

// contoh 3
let arr1 = [1, 2];
let arr2 = [3, 4];
let combined = [...arr1, ...arr2];

console.log(combined); // [1, 2, 3, 4]

// contoh 4 : pemanggilan fungsi=
function sum(a, b, c) {
  return a + b + c;
}

let nums = [1, 2, 3];
console.log(sum(...nums)); // 6
*/