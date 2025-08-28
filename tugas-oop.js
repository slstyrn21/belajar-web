// Soal 1A : buat setter getter
console.log("-------------------------------------")

class Animal {
    constructor(name) {
        this._name = name
        this._legs = 4
        this._cold_blooded = false
    }

    get name() {
        return this._name
    }
    set name(value) {
        this._name = value
    }
    get legs() {
        return this._legs
    }
    set legs(value) {
        this._legs = value
    }
    get cold_blooded() {
        return this._cold_blooded
    }
    set cold_blooded(value) {
        this._cold_blooded = value
    }
    
}

var sheep = new Animal("shaun")

console.log(sheep.name) // "shaun"
console.log(sheep.legs) // 4
console.log(sheep.cold_blooded) // false
sheep.legs = 3
console.log(sheep.legs)

// Soal 1B : buat inheritance dan tambahan function pada masing2 class anak
console.log("-------------------------------------")

class Frog extends Animal {
    constructor(nama) {
        super(nama)
    }
    jump() {
        console.log("hop hop") 
    }
}

class Ape extends Animal {
    constructor(nama) {
        super(nama)
    }
    yell() {
        console.log("Auoooo")
    }
}

var sungokong = new Ape("kera sakti")
sungokong.yell() // "Auooo"
sungokong.legs = 2
console.log(sungokong.name)
console.log(sungokong.legs)
console.log(sungokong.cold_blooded)

var kodok = new Frog("buduk")
kodok.jump() // "hop hop"
console.log(kodok.name)
console.log(kodok.legs)
console.log(kodok.cold_blooded)

// Soal 2 : ubah fungsi menjadi class
class Clock {
    constructor({ template }) { //template = destructuring object
        this.template = template;
        this.timer = null; // tempat nyimpan interval ID
    }
    render() {
        var date = new Date();

        var hours = date.getHours();
        if (hours < 10) hours = '0' + hours;

        var mins = date.getMinutes();
        if (mins < 10) mins = '0' + mins;

        var secs = date.getSeconds();
        if (secs < 10) secs = '0' + secs;

        var output = this.template
        .replace('h', hours)
        .replace('m', mins)
        .replace('s', secs);

        console.log(output);
    }

    start() {
        this.render();
        this.timer = setInterval(() => this.render(), 1000);
    }

    stop() {
        clearInterval(this.timer)
    }

}

var clock = new Clock({ template: 'h:m:s' }); // memanggil object dg format h:m:s
clock.start();

