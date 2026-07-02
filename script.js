document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. DEKLARASI ELEMEN HALAMAN DAN TOMBOL
       ========================================== */
    const halamanUtama = document.getElementById('halaman-utama');
    const halamanGame = document.getElementById('halaman-game');
    const halamanTiga = document.getElementById('halaman-tiga');
    
    const btnMulai = document.getElementById('btn-mulai');
    const btnKembali = document.getElementById('btn-kembali');
    const btnLanjut = document.getElementById('btn-lanjut');           
    const btnKembaliKe2 = document.getElementById('btn-kembali-ke-2'); 
    
    const bgMusic = document.getElementById('bg-music');
    const btnAudio = document.getElementById('btn-audio');     
    const btnAudio2 = document.getElementById('btn-audio-2');  

    const btnInfo = document.getElementById('btn-info');
    const btnInfo2 = document.getElementById('btn-info-2');

    const btnAudio3 = document.getElementById('btn-audio-3');
    const btnInfo3 = document.getElementById('btn-info-3');
    const tombolKelompok = document.querySelectorAll('.btn-kelompok');

    const halamanEmpat = document.getElementById('halaman-empat');
    const btnKembaliKe3 = document.getElementById('btn-kembali-ke-3');
    const teksJudulKelompok = document.getElementById('teks-judul-kelompok');
    const teksIsiMasalah = document.getElementById('teks-isi-masalah');

    // Menyimpan cerita/kasus untuk masing-masing kelompok
    const dataKasus = {
    "1": "Hari ini, Detektif mendapat laporan dari SD Nusantara. Banyak anak yang sering merasa lemas dan tidak fokus belajar. Coba selidiki informasi nilai gizi pada kemasan susu kotak mereka, apakah kandungan 'Zat Besi' dan 'Gula' di dalamnya sudah sesuai?",
    "2": "Kasus baru! Budi sangat suka jajan makanan ringan bersin-bersin (chiki). Akhir-akhir ini berat badannya naik drastis. Detektif, tugasmu adalah menganalisis kandungan Natrium (garam) dan Lemak Jenuh pada kemasan jajanannya!",
    "3": "Seorang atlet cilik bernama Siti ingin mengikuti lomba lari, tapi ia bingung memilih minuman energi. Cek komposisi minuman A dan B, bantu Siti menemukan mana yang memiliki protein lebih tinggi dan gula buatan lebih rendah!",
    "4": "Bahaya sembelit melanda Desa Ceria! Warga jarang makan sayur dan lebih suka mie instan. Temukan solusi dengan meneliti tabel nilai gizi mi instan, dan jelaskan mengapa kurangnya 'Serat Pangan' bisa jadi penyebab masalah ini.",
    "5": "Kasus misteri alergi! Ani mengalami gatal-gatal setelah memakan biskuit cokelat. Detektif, baca dengan teliti bagian 'Komposisi' dan 'Peringatan Alergen' pada label kemasan. Apa bahan tersembunyi yang mungkin memicu alerginya?"
};

    /* ==========================================
       2. LOGIKA MEMORI CATATAN HALAMAN (ANTI-RESET REFRESH)
       ========================================== */
    const halamanTerakhir = localStorage.getItem('halamanAktif');

    if (halamanTerakhir === 'game') {
        halamanUtama.style.display = 'none';
        halamanGame.style.display = 'flex';
        halamanTiga.style.display = 'none';
    } else if (halamanTerakhir === 'halaman3') {
        halamanUtama.style.display = 'none';
        halamanGame.style.display = 'none';
        halamanTiga.style.display = 'flex';
    } else {
        halamanUtama.style.display = 'flex';
        halamanGame.style.display = 'none';
        halamanTiga.style.display = 'none';
    }

    /* ==========================================
       3. LOGIKA NAVIGASI PERPINDAHAN HALAMAN
       ========================================== */
    // Halaman 1 -> Halaman 2
    if (btnMulai) {
        btnMulai.addEventListener('click', () => {
            halamanUtama.style.display = 'none';  
            halamanGame.style.display = 'flex';   
            localStorage.setItem('halamanAktif', 'game');
        });
    }

    // Halaman 2 -> Halaman 1
    if (btnKembali) {
        btnKembali.addEventListener('click', () => {
            halamanGame.style.display = 'none';   
            halamanUtama.style.display = 'flex';  
            localStorage.setItem('halamanAktif', 'utama');
        });
    }

    // Halaman 2 -> Halaman 3
    if (btnLanjut) {
        btnLanjut.addEventListener('click', () => {
            halamanGame.style.display = 'none';
            halamanTiga.style.display = 'flex';
            localStorage.setItem('halamanAktif', 'halaman3');
        });
    }

    // Halaman 3 -> Halaman 2
    if (btnKembaliKe2) {
        btnKembaliKe2.addEventListener('click', () => {
            halamanTiga.style.display = 'none';
            halamanGame.style.display = 'flex';
            localStorage.setItem('halamanAktif', 'game');
        });
    }

if (btnKembaliKe3) {
    btnKembaliKe3.addEventListener('click', () => {
        halamanEmpat.style.display = 'none';
        halamanTiga.style.display = 'flex';
        localStorage.setItem('halamanAktif', 'halaman3');
    });
}


   // Mendeteksi tombol kelompok mana yang ditekan siswa
tombolKelompok.forEach(tombol => {
    tombol.addEventListener('click', () => {
        const nomorKelompok = tombol.getAttribute('data-kelompok');

        // 1. Mengubah Teks Judul dan Isi Kasus sesuai nomor kelompok
        teksJudulKelompok.textContent = `Misi Kelompok ${nomorKelompok}`;
        teksIsiMasalah.textContent = dataKasus[nomorKelompok];

        // 2. Pindah Halaman dari 3 ke 4
        halamanTiga.style.display = 'none';
        halamanEmpat.style.display = 'flex';

        // 3. Simpan posisi halaman agar anti-reset
        localStorage.setItem('halamanAktif', 'halaman4');
        localStorage.setItem('kelompokAktif', nomorKelompok); // Ingat kelompoknya
    });
});

    /* ==========================================
       4. PENGATURAN MUSIK & POP-UP PETUNJUK
       ========================================== */
    let audioOn = false; 
    function aturAudio() {
        audioOn = !audioOn; 
        if (audioOn) {
            bgMusic.play().catch(err => console.log("Musik butuh interaksi awal dari user.")); 
            if (btnAudio) btnAudio.style.backgroundColor = '#ff9f43';
            if (btnAudio2) btnAudio2.style.backgroundColor = '#ff9f43';
        } else {
            bgMusic.pause(); 
            if (btnAudio) btnAudio.style.backgroundColor = '#7f8c8d';
            if (btnAudio2) btnAudio2.style.backgroundColor = '#7f8c8d';
        }
    }
    if (btnAudio) btnAudio.addEventListener('click', aturAudio);
    if (btnAudio2) btnAudio2.addEventListener('click', aturAudio);

    if (btnAudio3) btnAudio3.addEventListener('click', aturAudio);
if (btnInfo3) btnInfo3.addEventListener('click', tampilkanInfo);

    function tampilkanInfo() {
        alert("Petunjuk: Tonton video pengantar terlebih dahulu untuk memulai penyelidikan gizi!");
    }
    if (btnInfo) btnInfo.addEventListener('click', tampilkanInfo);
    if (btnInfo2) btnInfo2.addEventListener('click', tampilkanInfo);
});

// Mendeteksi tombol kelompok mana yang ditekan siswa
tombolKelompok.forEach(tombol => {
    tombol.addEventListener('click', (e) => {
        // Mengambil nomor kelompok dari atribut HTML 'data-kelompok'
        const nomorKelompok = tombol.getAttribute('data-kelompok');

        // Aksi sementara: Memberikan notifikasi konfirmasi sukses
        alert(`Selamat bekerja Kelompok ${nomorKelompok}! Misi penyelidikan Anda telah dicatat.`);

        /* 💡 TIPS PEMULA: Di masa depan, baris alert di atas bisa Anda ganti 
           untuk mengarahkan siswa masuk ke Halaman Lembar Kerja (Halaman 4) 
           khusus masing-masing kelompok!
        */
    });
});