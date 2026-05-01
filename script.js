// Fungsi untuk tombol di header
function salam() {
    alert("Halo! Terima kasih sudah mengunjungi profil Rangga.");
}

// Fungsi untuk mengubah teks di bagian hobi
function ubahHobi() {
    const hobi = document.getElementById("teks-hobi");
    hobi.innerHTML = "Saya suka Basket karena melatih fisik, dan Game karena melatih strategi otak!";
    hobi.style.color = "blue";
    hobi.style.fontWeight = "bold";
}

console.log("Website Rangga siap digunakan!");