const nama = "Chaeril Anugrah"
let usia = 5;

let biodata = document.getElementById('biodata');

function generateBiodata() {
let generasi;

    if (usia >= 0 && usia <= 5) {
        generasi = "generasi balita"
    } else if (usia >= 6 && usia <= 11) {
        generasi = "anak-anak"
    } else if (usia >=12 && usia <= 25) {
        generasi = "generasi remaja"
    } else if (usia >= 26 && usia <= 45) {
        generasi = "generasi dewasa" 
    } else if (usia >= 46 && usia <= 60) {
        generasi= "generasi lansia"
    } else {
        generasi= "generasi fosil HAHAHA"
    } 

    return biodata.innerHTML = generasi

}
console.log(nama);
console.log(usia);
generateBiodata();