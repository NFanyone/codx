let passwordLenght = document.getElementById("passwordLength"); // pemanggilan document dari id yang ada pada html
let password = document.getElementById("password");
let saveButton = document.getElementById("saveButton");
function generatePassword(len) {
  //fungsi dengan parameter length didalamnya
  const lowerAlphabet = "abcdefghijklmnopqrstuvwxyz"; //variabel
  const upperAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numeric = "0123456789";
  const symbol = "@#$%^&*()_-=+[]{}|';:/?.><,`~";

  const data = lowerAlphabet + upperAlphabet + numeric + symbol; //gabungan variabel yang akan diolah menjadi random password
  let generator = ""; // hasil generate random password
  for (let index = 0; index < len; index++) {
    // kondisi
    generator += data[~~(Math.random() * data.length)];
  }

  return generator; //pengulangan
}

function getPassword() {
  const len = parseInt(passwordLength.value); // ubah dari string ke angka
  if (isNaN(len) || len <= 0) {
    // kondisi. jika length merupakan NaN (Not a Number) atau jika length lebih kecil atau sama dengan 0 maka,
    alert("Masukkan panjang password yang valid!"); // pop up peringaatan
    return; //pengulangan
  }

  const newPassword = generatePassword(len); // membuat variabel yang memanggil funsi generatePassword beserta parameter length
  password.value = newPassword; //kemudian, variabel password dari id input yang ada pada html akan diisi dengan nilai yang dipanggil oleh variabel newPassword
  setTimeout(() => {
    // delay
    alert("password has benn generated!"); // pop up peringatan
  }, 1000); // 2000 milidetik (2 detik)
}
const savePassword = () => {
  document.title = password.value;
  saveButton.setAttribute(
    "href",
    "data:text/plain;charset=utf-8," + encodeURIComponent(`password saya: ${document.title}`)
  );
  saveButton.setAttribute("download", "MyPasswordGeneratorLOG.txt");
  setTimeout(() => {
    alert("berhasil disimpan");
  }, 1000);
};
