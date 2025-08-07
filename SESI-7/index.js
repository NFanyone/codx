const http = require("http");
const rupiah = require("rupiah-format");
const fs = require("fs");
const host = "127.0.0.1";
const port = 3001;

const server = http.createServer(function (request, response) {
  const nama = "Chaeril Anugrah";
  let uang = 500000;
  let jajan = 350000;
  let sisa = uang - jajan;

  uang = rupiah.convert(uang);
  jajan = rupiah.convert(jajan);
  sisa = rupiah.convert(sisa);

  fs.appendFile("sisa uang.txt", sisa, () => {
    console.log("file sisa uang berhasil disismpan");
  });

  const hasil = `
  <head>
  <title>SESI 7 BACK END</title>
  </head>
  <body>
  <h1 style="background-color: black; color: white; padding: 20px; text-align: center; ">XXTNTCXA</h1>
  </body>
  <p class="font-family: arial">
  
  nama saya ${nama}, saya memiliki uang tunai sebanyak ${uang}, hari ini saya membeli barang dengan harga ${jajan} maka dari itu, sisa uang saya sebanyak ${sisa}
  </p>`;

  response.statusCode = 200;
  response.end(hasil);
});

server.listen(port, host, "", function () {
  console.log(`server menyala di ${host}:${port}`);
});
