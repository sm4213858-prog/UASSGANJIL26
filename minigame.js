// variabel untuk menyimpan porsi makan kucing 
// dengan nilai awal nol (0)
let porsi = 0

// siapkan aset suara di variabel 
let suaraMakan = new Audio("riset.mp3")
let suaramain = new Audio("tabungan.mp3")
let suarariset = new Audio("uang.mp3")

function tabung() {
  // efek suara makan 
  suaraMakan.currentTime = 0
  suaraMakan.play()
  
  // 1. ambil teks dari input angka kotak teks
  let teksinput = document.getElementById('input-koin').value
  
  // 2. ubah string menjadi angka
  let jumlahMakanan = Number(teksinput)
  
  // 3. operasi penjumlahan angka
  porsi = porsi + jumlahMakanan
  
  updateTampilan()
}

// fusngsi untuk mengajak main kucing (porsi dikurangi 1)
function tarik() {
  // efek suara ajakMain
 suaramain.currentTime = 0
  suaramain.play()
  
  // mengurangi porsi 1 tapi cegah jangan sampai negatif 
  if (porsi > 0) {
    porsi = porsi - 1
  }
  
  updateTampilan()
}

function reset() {
  // efek suara reset
 suarariset.currentTime = 0
  suarariset.play()
  porsi = 0
  
  updateTampilan()
}
//fungsi untuk memperbarui tampilan html
function updateTampilan(){
  // update angaka porsi makan
  document.getElementById('teks-porsi').innerText = porsi
  
  if (porsi >= 20) {
    // ganti gambar menjadi kucing gemuk
    document.getElementById('foto-koin').src = "koin1.jpg"
    
    //menampilkan tulisan kucing gemuk
    document.getElementById('status-koin').innerText = "sudah kaya 🤑💰"
    
  } else if (porsi >= 5) {
    
    //ganti gambar kucing menjadi sedang
    document.getElementById('foto-koin').src = "koin3.jpg"
  
    //menampilkan tulisan kucing sedang 
    document.getElementById('status-koin').innerText = "tambah koin🪙"
  
} else {
  //ganti gambar kucing menjadi sedang
    document.getElementById('foto-koin').src = "koin2.jpg"
  
    //menampilkan tulisan kucing sedang 
    document.getElementById('status-koin').innerText = "mulai menabung🪙"
}
}
