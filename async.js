// 1. Asynchronous : program yang berjalan bersamaan, tanpa menunggu. tidak dari atas ke bawah scr berurutan

setTimeout(function(){
    console.log("Saya dijalankan belakangan")
}, 3000)

console.log("Saya dijalankan pertama")

// Cara mengatasi async -> callback dan promise

// 2. Callback : function yang dipanggil ketika function lain selesai menjalankan programnya.

function periksaDokter(nomorAntri, callback) {
    if(nomorAntri > 10) {
        callback(false)
    } else if(nomorAntri < 10) {
        callback(true)
    }
}

periksaDokter(65, function(check) {
    if(check) {
        console.log("sebentar lagi giliran saya")
    } else {
        console.log("saya jalan-jalan dulu")
    }
})

// 3. Menggabungkan Callback dan SetTimeOut
function periksaAntrianDokter(nomorAntri, callback) {
    console.log("sekarang antrian ke-", nomorAntri)
    setTimeout(function(){
        if(nomorAntri === 10) {
            console.log("Saya masuk ruangan dokter")
            callback(0)
        } else {
            console.log("Saya masih menunggu")
            callback(nomorAntri+1)
        }
    }, 1000)
}
periksaAntrianDokter(7, function(nomorAntrianBaru) {
    periksaAntrianDokter(nomorAntrianBaru, function(nomorAntrianBaru1){
        periksaAntrianDokter(nomorAntrianBaru1, function(nomorAntrianBaru2){
            periksaAntrianDokter(nomorAntrianBaru2, function(nomorAntrianBaru3){
                return nomorAntrianBaru3
            })
        })
    })
})

// 4. Callback dg Recursive Function
function execute(nomorAntri){
    periksaAntrianDokter(nomorAntri, function(nomorAntrianBaru){
        if (nomorAntri !== 0){
            execute(nomorAntrianBaru)
        }
    })
}

execute(7)

// 5. Promise : menangani proses asinkron, proses yg hasilnya tdk lgsg tersedia saat kode dijalankan (janji).

var isMomHappy = false

var willGetNewPhone = new Promise((resolve, reject) => {
    if (isMomHappy) {
        var phone = {
            brand: 'Samsung',
            color: 'black'
        }
        resolve(phone) //kalau resolve akan lempar ke then
    } else {
        var reason = new Error('Mom is not happy')
        reject(reason) //kalau rejecr/error akan lempar ke catch
    }
})

function askMom() {
    willGetNewPhone
        .then(function(fulfilled) {
            console.log(fulfilled)
        })
        .catch(function(error) {
            console.log(error.message)
        })
}

askMom()

// 6. Contoh Promise Lain dg return

function periksaDataPasien(nomorIdPasien) {
    var dataPasien = [
        {id: 1, nama: "John", jenisKelamin: "Laki-laki"},
        {id: 2, nama: "Michael", jenisKelamin: "Laki-laki"},
        {id: 3, nama: "Sarah", jenisKelamin: "Perempuan"},
        {id: 4, nama: "Frank", jenisKelamin: "Laki-laki"}
    ]
    return new Promise((resolve, reject) => {
        var pasien = dataPasien.find(x => x.id === nomorIdPasien) //mencari 1 data yang id === nomorIdPasien
        if (pasien === undefined) {
            reject("data pasien tidak ada")
        } else {
            resolve(pasien)
        }
    })
}

periksaDataPasien(5).then(function(data){
    console.log(data)
}).catch(function(err){
    console.log(err)
})

// 7. Async/Await : fitur u/ menangani proses asinkron (yg butuh waktu) spy terlihat spt kode biasa yg urut. gak pindah ke step berikutnya sampai selese dijalankan

function doAsync() {
    return new Promise((resolve, reject) => {
        var check = false
        if (check) {
            resolve("berhasil")
        } else {
            reject("gagal")
        }
    })
}

async function hello() {
    var result = await doAsync()
    console.log(result)
}

hello()

// 8. Error Handling : try/catch

async function hello() {
    try {
        var result = await doAsync()
        console.log(result) 
    } catch(err) {
        console.log(err)
    }
}

hello()