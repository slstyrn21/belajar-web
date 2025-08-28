// function myFunction(a,b) {
//     return a*b;
// }

// let x = myFunction(4,3);
// console.log("Hasil : ", x);

function luasPersegiPanjang(panjang, lebar) {
    return panjang * lebar;
}

function luasLingkaran(r) {
    let phi = 3.14;
    return phi * (r**2);
}

function luasSegitiga(alas, tinggi) {
    return 0.5 * alas * tinggi;
}

console.log("Luas Persegi Panjang = ", luasPersegiPanjang(10, 20));
console.log("Luas Lingkaran = ", luasLingkaran(14));
console.log("Luas Segitiga = ", luasSegitiga(6, 8));