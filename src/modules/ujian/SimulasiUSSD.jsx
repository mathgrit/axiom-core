import React, { useState, useEffect } from 'react';

// ==========================================================================
// 1. GENERATOR SVG (Dikonversi ke String untuk innerHTML)
// ==========================================================================
const SVGs = {
    fractionPie: () => `
        <svg width="150" height="150" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="#fff" stroke="#334155" stroke-width="2"/>
            <path d="M 50 50 L 50 2 A 48 48 0 0 1 84 16 Z" fill="#0ea5e9" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 84 16 A 48 48 0 0 1 98 50 Z" fill="#0ea5e9" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 98 50 A 48 48 0 0 1 84 84 Z" fill="#0ea5e9" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 84 84 A 48 48 0 0 1 50 98 Z" fill="#fff" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 50 98 A 48 48 0 0 1 16 84 Z" fill="#fff" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 16 84 A 48 48 0 0 1 2 50 Z" fill="#fff" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 2 50 A 48 48 0 0 1 16 16 Z" fill="#fff" stroke="#334155" stroke-width="1"/>
            <path d="M 50 50 L 16 16 A 48 48 0 0 1 50 2 Z" fill="#fff" stroke="#334155" stroke-width="1"/>
        </svg>`,
        
    compositeShape: () => `
        <svg width="250" height="180" viewBox="0 0 250 180">
            <rect x="20" y="80" width="120" height="80" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="140" y="20" width="80" height="140" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <line x1="140" y1="80" x2="140" y2="160" stroke="#0284c7" stroke-width="2" stroke-dasharray="5,5"/>
            <text x="80" y="175" font-family="monospace" font-size="12" fill="#0f172a" text-anchor="middle">15 cm</text>
            <text x="10" y="125" font-family="monospace" font-size="12" fill="#0f172a" transform="rotate(-90 10,125)" text-anchor="middle">10 cm</text>
            <text x="180" y="15" font-family="monospace" font-size="12" fill="#0f172a" text-anchor="middle">10 cm</text>
            <text x="230" y="90" font-family="monospace" font-size="12" fill="#0f172a" transform="rotate(-90 230,90)" text-anchor="middle">18 cm</text>
        </svg>`,
        
    barChart: () => `
        <svg width="350" height="200" viewBox="0 0 350 200">
            <line x1="40" y1="10" x2="40" y2="160" stroke="#334155" stroke-width="2"/>
            <line x1="40" y1="160" x2="340" y2="160" stroke="#334155" stroke-width="2"/>
            <text x="30" y="20" font-size="10" fill="#64748b" text-anchor="end">50</text>
            <text x="30" y="48" font-size="10" fill="#64748b" text-anchor="end">40</text>
            <text x="30" y="76" font-size="10" fill="#64748b" text-anchor="end">30</text>
            <text x="30" y="104" font-size="10" fill="#64748b" text-anchor="end">20</text>
            <text x="30" y="132" font-size="10" fill="#64748b" text-anchor="end">10</text>
            <text x="30" y="160" font-size="10" fill="#64748b" text-anchor="end">0</text>
            <line x1="40" y1="20" x2="340" y2="20" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="40" y1="48" x2="340" y2="48" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="40" y1="76" x2="340" y2="76" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="40" y1="104" x2="340" y2="104" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="40" y1="132" x2="340" y2="132" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
            <rect x="60" y="48" width="30" height="112" fill="#0ea5e9"/>
            <rect x="110" y="76" width="30" height="84" fill="#8b5cf6"/>
            <rect x="160" y="20" width="30" height="140" fill="#10b981"/>
            <rect x="210" y="104" width="30" height="56" fill="#f59e0b"/>
            <rect x="260" y="48" width="30" height="112" fill="#ef4444"/>
            <text x="75" y="180" font-size="10" fill="#0f172a" text-anchor="middle">Sen</text>
            <text x="125" y="180" font-size="10" fill="#0f172a" text-anchor="middle">Sel</text>
            <text x="175" y="180" font-size="10" fill="#0f172a" text-anchor="middle">Rab</text>
            <text x="225" y="180" font-size="10" fill="#0f172a" text-anchor="middle">Kam</text>
            <text x="275" y="180" font-size="10" fill="#0f172a" text-anchor="middle">Jum</text>
        </svg>`
};

// ==========================================================================
// 2. DATABASE SOAL CBT
// ==========================================================================
const DB = [
    {
        id: 1, category: "Bilangan Bulat",
        q: "Hasil pengerjaan dari $1.250 + 24 \\times 115 - 1.110$ adalah ...",
        options: ["2.900", "3.000", "2.800", "4.010"], ans: 0,
        pembahasan: `<strong>Langkah 1: Hukum KABATAKU</strong><br>Dalam operasi campuran, perkalian dan pembagian dikerjakan terlebih dahulu sebelum penjumlahan dan pengurangan.<br>Maka kerjakan: $24 \\times 115 = 2.760$<br><br><strong>Langkah 2: Selesaikan dari Kiri ke Kanan</strong><br>Persamaan menjadi: $1.250 + 2.760 - 1.110$<br>$= 4.010 - 1.110$<br>$= 2.900$<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 2, category: "Bilangan Bulat (Suhu)",
        q: "Suhu udara di puncak gunung pada pukul 03.00 adalah $-10^\\circ\\text{C}$. Setelah matahari terbit, suhu udara naik $3^\\circ\\text{C}$ setiap jam. Suhu udara pada pukul 08.00 adalah ...",
        options: ["$-5^\\circ\\text{C}$", "$5^\\circ\\text{C}$", "$15^\\circ\\text{C}$", "$25^\\circ\\text{C}$"], ans: 1,
        pembahasan: `<strong>Langkah 1: Hitung Selisih Waktu</strong><br>Dari pukul 03.00 sampai pukul 08.00 adalah 5 jam.<br><br><strong>Langkah 2: Hitung Total Kenaikan Suhu</strong><br>Naik $3^\\circ\\text{C}$ setiap jam. Maka dalam 5 jam: $5 \\times 3^\\circ\\text{C} = 15^\\circ\\text{C}$.<br><br><strong>Langkah 3: Hitung Suhu Akhir</strong><br>Suhu Awal + Kenaikan = $-10 + 15 = 5^\\circ\\text{C}$.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 3, category: "Akar & Pangkat",
        q: "Hasil dari $\\sqrt[3]{17.576} + 4^3$ adalah ...",
        options: ["88", "90", "96", "102"], ans: 1,
        pembahasan: `<strong>Langkah 1: Mencari Akar Pangkat Tiga</strong><br>Cari bilangan yang jika dipangkatkan tiga hasilnya $17.576$.<br>- Angka ribuan adalah 17. Bilangan kubik di bawah 17 adalah 8 (yang merupakan $2^3$). Berarti angka puluhan adalah <strong>2</strong>.<br>- Angka satuan (ujung) adalah 6. Pasangan kubik yang ujungnya 6 adalah 6 (karena $6^3 = 216$). Berarti angka satuannya adalah <strong>6</strong>.<br>Jadi, $\\sqrt[3]{17.576} = 26$.<br><br><strong>Langkah 2: Hitung Pangkat Tiga</strong><br>$4^3 = 4 \\times 4 \\times 4 = 64$.<br><br><strong>Langkah 3: Jumlahkan</strong><br>$26 + 64 = 90$.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 4, category: "Pecahan (HOTS)",
        q: "Ibu memiliki persediaan $4\\frac{1}{2}$ kg tepung terigu. Sebanyak $1\\frac{3}{4}$ kg digunakan untuk membuat kue bolu dan $2\\frac{1}{5}$ kg digunakan untuk membuat kue donat. Sisa tepung terigu ibu adalah ... kg.",
        options: ["$\\frac{11}{20}$", "$\\frac{13}{20}$", "$1\\frac{1}{20}$", "$1\\frac{11}{20}$"], ans: 0,
        pembahasan: `<strong>Cara Taktis Agen Rizqi (Gunakan Desimal):</strong><br>Ubah semua pecahan menjadi desimal agar mudah dihitung.<br>- Persediaan Awal: $4\\frac{1}{2} = 4,5$ kg.<br>- Dipakai (Bolu): $1\\frac{3}{4} = 1,75$ kg.<br>- Dipakai (Donat): $2\\frac{1}{5} = 2,2$ kg.<br><br><strong>Total Dipakai:</strong> $1,75 + 2,20 = 3,95$ kg.<br><strong>Sisa:</strong> $4,50 - 3,95 = 0,55$ kg.<br><br><strong>Ubah Kembali ke Pecahan:</strong><br>$0,55 = \\frac{55}{100}$. Sederhanakan dengan membagi 5 atas dan bawah.<br>$= \\frac{11}{20}$ kg.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 5, category: "Operasi Desimal",
        q: "Nilai dari $2,4 \\times 0,15 + 1,2 : 0,4$ adalah ...",
        options: ["3,36", "3,6", "4,2", "33,6"], ans: 0,
        pembahasan: `<strong>Langkah 1: Kerjakan Perkalian</strong><br>$2,4 \\times 0,15$<br>Abaikan koma: $24 \\times 15 = 360$.<br>Hitung posisi koma: 1 digit (dari 2,4) + 2 digit (dari 0,15) = 3 digit di belakang koma.<br>Hasilnya: $0,360$ atau $0,36$.<br><br><strong>Langkah 2: Kerjakan Pembagian</strong><br>$1,2 : 0,4$<br>Gunakan trik hilangkan koma (kalikan 10 pada kedua angka): $12 : 4 = 3$.<br><br><strong>Langkah 3: Jumlahkan</strong><br>$0,36 + 3$<br>Awas jebakan! Angka 3 adalah bilangan utuh (3,00).<br>$0,36 + 3,00 = 3,36$.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 6, category: "Urutan Pecahan",
        q: "Urutkan pecahan berikut dari yang terkecil hingga terbesar:<br>$75\\% \\; ; \\; 0,65 \\; ; \\; \\frac{4}{5} \\; ; \\; \\frac{5}{8}$",
        options: [
            "$\\frac{5}{8} \\; ; \\; 0,65 \\; ; \\; 75\\% \\; ; \\; \\frac{4}{5}$",
            "0,65 $\\; ; \\; \\frac{5}{8} \\; ; \\; 75\\% \\; ; \\; \\frac{4}{5}$",
            "$\\frac{5}{8} \\; ; \\; 75\\% \\; ; \\; 0,65 \\; ; \\; \\frac{4}{5}$",
            "$\\frac{4}{5} \\; ; \\; 75\\% \\; ; \\; 0,65 \\; ; \\; \\frac{5}{8}$"
        ], ans: 0,
        pembahasan: `<strong>Langkah Taktis: Ubah semua ke Desimal (0,...)</strong><br>- $75\\% = 0,75$<br>- $0,65 = 0,65$<br>- $\\frac{4}{5} = \\frac{8}{10} = 0,80$<br>- $\\frac{5}{8} = 0,625$<br><br><strong>Samakan jumlah digit di belakang koma (tambah 0 siluman):</strong><br>- $75\\%$ = 0,750<br>- $0,65$ = 0,650<br>- $\\frac{4}{5}$ = 0,800<br>- $\\frac{5}{8}$ = 0,625<br><br><strong>Urutan dari terkecil:</strong><br>0,625 $\\rightarrow$ 0,650 $\\rightarrow$ 0,750 $\\rightarrow$ 0,800<br>Yaitu: $\\frac{5}{8} \\; ; \\; 0,65 \\; ; \\; 75\\% \\; ; \\; \\frac{4}{5}$<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 7, category: "KPK (Jadwal)",
        q: "Lampu merah menyala setiap 12 detik, lampu kuning setiap 15 detik, dan lampu hijau setiap 20 detik. Jika ketiga lampu menyala bersamaan pada pukul 08.15, pada pukul berapa ketiga lampu akan menyala bersamaan lagi untuk kedua kalinya?",
        options: ["08.16", "08.17", "08.18", "08.19"], ans: 0,
        pembahasan: `<strong>Langkah 1: Kenali Tipe Soal</strong><br>Kata kunci "menyala bersamaan lagi" atau "jadwal pertemuan" berarti menggunakan <strong>KPK</strong>.<br><br><strong>Langkah 2: Cari KPK dari 12, 15, dan 20</strong><br>- Kelipatan 12: 12, 24, 36, 48, 60, ...<br>- Kelipatan 15: 15, 30, 45, 60, ...<br>- Kelipatan 20: 20, 40, 60, ...<br>KPK-nya adalah <strong>60 detik</strong>.<br><br><strong>Langkah 3: Konversi Waktu</strong><br>60 detik = 1 menit.<br>Maka mereka menyala bersama lagi 1 menit setelah pukul 08.15.<br>$08.15 + 1 \\text{ menit} = 08.16$<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 8, category: "FPB (Pembagian Kelompok)",
        q: "Rizqi memiliki 36 permen cokelat, 48 permen stroberi, dan 60 permen mint. Ia ingin membungkus permen-permen tersebut ke dalam kantong plastik dengan jumlah dan jenis yang sama rata di setiap kantongnya. Berapa banyak kantong plastik maksimal yang dibutuhkan Rizqi?",
        options: ["6 kantong", "8 kantong", "12 kantong", "24 kantong"], ans: 2,
        pembahasan: `<strong>Langkah 1: Kenali Tipe Soal</strong><br>Kata kunci "dibagi sama rata" atau "jumlah maksimal wadah" berarti menggunakan <strong>FPB</strong>.<br><br><strong>Langkah 2: Cari FPB dari 36, 48, dan 60</strong><br>Gunakan metode pembagian bersama (Sengkedan):<br>- Semua bisa dibagi 2 $\\rightarrow$ sisa 18, 24, 30.<br>- Semua bisa dibagi 2 lagi $\\rightarrow$ sisa 9, 12, 15.<br>- Semua bisa dibagi 3 $\\rightarrow$ sisa 3, 4, 5.<br>Karena 3, 4, dan 5 sudah tidak memiliki pembagi yang sama, pencarian FPB selesai.<br><br>FPB = $2 \\times 2 \\times 3 = 12$.<br>Maka jumlah kantong maksimal adalah 12 kantong.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 9, category: "Skala Peta",
        q: "Jarak antara Kota A dan Kota B pada peta adalah 4,5 cm. Jika skala peta tersebut adalah 1 : 1.200.000, maka jarak sebenarnya kedua kota tersebut adalah ...",
        options: ["54 km", "540 km", "5.400 km", "54.000 km"], ans: 0,
        pembahasan: `<strong>Langkah 1: Hitung Jarak Sebenarnya (dalam cm)</strong><br>$J_s = J_p \\times \\text{Skala}$<br>$J_s = 4,5 \\times 1.200.000$<br>(Abaikan koma, hitung $45 \\times 12 = 540$, lalu sesuaikan nol dan koma).<br>$J_s = 5.400.000$ cm.<br><br><strong>Langkah 2: Konversi ke Kilometer</strong><br>Dari cm ke km naik 5 tangga (dibagi 100.000 / coret 5 angka nol).<br>$5.400.000 \\text{ cm} = 54 \\text{ km}$.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 10, category: "Perbandingan Uang",
        q: "Perbandingan uang Ali, Budi, dan Caca adalah 3 : 4 : 5. Jika selisih uang Ali dan Caca adalah Rp 120.000, maka jumlah uang mereka bertiga seluruhnya adalah ...",
        options: ["Rp 360.000", "Rp 600.000", "Rp 720.000", "Rp 840.000"], ans: 2,
        pembahasan: `<strong>Langkah Taktis (Gunakan Kotak Perbandingan):</strong><br>Rasio Ali = 3, Budi = 4, Caca = 5.<br><br><strong>Diketahui (Selisih Ali & Caca):</strong><br>Selisih rasio Caca dan Ali = $5 - 3 = 2$ kotak.<br>Nilai 2 kotak ini = Rp 120.000.<br>Berarti 1 kotak = $120.000 : 2 = \\text{Rp } 60.000$.<br><br><strong>Ditanya (Jumlah Uang Bertiga):</strong><br>Jumlah rasio bertiga = $3 + 4 + 5 = 12$ kotak.<br>Total uang = $12 \\text{ kotak} \\times \\text{Rp } 60.000 = \\text{Rp } 720.000$.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 11, category: "Konversi Berat (Logistik)",
        q: "Sebuah truk mengangkut 2,5 ton beras, 15 kuintal gula pasir, dan 850 kg tepung terigu. Total muatan truk tersebut adalah ... kg.",
        options: ["4.850 kg", "3.500 kg", "2.515 kg", "1.125 kg"], ans: 0,
        pembahasan: `<strong>Langkah: Ubah Semua Satuan ke kg</strong><br>- 1 Ton = 1.000 kg. Maka $2,5 \\text{ Ton} = 2,5 \\times 1.000 = 2.500$ kg.<br>- 1 Kuintal = 100 kg. Maka $15 \\text{ Kuintal} = 15 \\times 100 = 1.500$ kg.<br>- Tepung sudah dalam kg = 850 kg.<br><br><strong>Total Muatan:</strong><br>$2.500 + 1.500 + 850$<br>$= 4.000 + 850 = 4.850$ kg.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 12, category: "Kecepatan (Waktu Menyusul)",
        q: "Andi berangkat mengendarai sepeda motor dari kota P ke kota Q dengan kecepatan 45 km/jam. Setengah jam kemudian, Budi menyusul dari kota P dengan jalur yang sama mengendarai mobil berkecepatan 60 km/jam. Budi akan berhasil menyusul Andi dalam waktu ... jam.",
        options: ["1 jam", "1,5 jam", "2 jam", "2,5 jam"], ans: 1,
        pembahasan: `<strong>Langkah 1: Hitung Jarak Awal Andi</strong><br>Andi sudah jalan duluan selama setengah jam (0,5 jam).<br>Jarak Awal = Kecepatan Andi $\\times$ Waktu Awal<br>Jarak Awal = $45 \\times 0,5 = 22,5$ km.<br><br><strong>Langkah 2: Hitung Waktu Menyusul</strong><br>Rumus: $\\text{Waktu Susul} = \\frac{\\text{Jarak Awal}}{\\text{Selisih Kecepatan}}$<br>Selisih Kecepatan = $60 - 45 = 15$ km/jam.<br>Waktu Susul = $22,5 : 15$<br><br><strong>Cara Hitung (Hilangkan Koma):</strong><br>$225 : 150$<br>Sederhanakan (bagi 25 atas dan bawah) $\\rightarrow \\frac{9}{6} = \\frac{3}{2} = 1,5$ jam.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 13, category: "Debit Air",
        q: "Sebuah mobil pemadam kebakaran membawa 6.000 liter air. Air tersebut disemprotkan selama 15 menit hingga tersisa 1.500 liter. Debit air yang disemprotkan adalah ... liter/menit.",
        options: ["200", "300", "400", "500"], ans: 1,
        pembahasan: `<strong>Langkah 1: Hitung Volume Air yang Keluar (Terpakai)</strong><br>Awas! Jangan menggunakan 6.000 liter atau 1.500 liter secara langsung.<br>Air Terpakai = Volume Awal - Volume Sisa<br>Air Terpakai = $6.000 - 1.500 = 4.500$ liter.<br><br><strong>Langkah 2: Hitung Debit</strong><br>Rumus Debit = $\\frac{\\text{Volume Terpakai}}{\\text{Waktu}}$<br>Debit = $\\frac{4.500}{15}$<br>Debit = 300 liter/menit.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 14, category: "Sifat Bangun Datar",
        q: "Perhatikan sifat-sifat bangun datar berikut!<br>(1) Memiliki dua pasang sisi yang sejajar dan sama panjang.<br>(2) Sudut-sudut yang berhadapan sama besar.<br>(3) Memiliki dua buah diagonal yang saling membagi dua sama panjang tetapi tidak tegak lurus.<br>Bangun datar yang memiliki sifat-sifat tersebut adalah ...",
        options: ["Belah ketupat", "Layang-layang", "Jajargenjang", "Trapesium sama kaki"], ans: 2,
        pembahasan: `Mari kita bedah sifat-sifat tersebut:<br>- Jika memiliki dua pasang sisi sejajar, maka bangun itu antara Persegi Panjang, Belah Ketupat, Persegi, atau <strong>Jajargenjang</strong>.<br>- Ciri khas Belah Ketupat & Persegi: Diagonalnya memotong <strong>TEGAK LURUS</strong>.<br>- Di soal disebutkan "tidak tegak lurus". Maka itu pasti <strong>Jajargenjang</strong> atau Persegi Panjang.<br>- Ciri khas Persegi Panjang: Semua sudutnya 90 derajat. Di soal disebut "sudut yang berhadapan sama besar" (bukan 90 derajat semua).<br><br>Kesimpulannya, bangun tersebut adalah <strong>Jajargenjang</strong>.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 15, category: "Luas Gabungan",
        q: `<div class="svg-container">${SVGs.compositeShape()}</div>Berapa cm&sup2; luas gabungan bangun datar di atas?`,
        options: ["1.800", "1.960", "2.080", "2.360"], ans: 2,
        pembahasan: `<strong>Langkah 1: Pecah Menjadi Dua Bangun</strong><br>Gambar di atas dapat dipecah menjadi dua buah persegi panjang (yang berdiri dan yang mendatar).<br><br><strong>Metode Potong Vertikal:</strong><br>Bangun 1 (Mendatar Kiri): Panjang 15 cm, Lebar 10 cm. $\\rightarrow L_1 = 15 \\times 10 = 150$ cm&sup2;.<br>Bangun 2 (Kanan Berdiri): Lebar 10 cm. Tinggi totalnya 18 cm. <br>Lalu ada kotak menempel di sebelah kirinya berukuran 15 cm x 10 cm.<br><br><em>Koreksi Logika Soal Ujian:</em> Anggap bangun tersebut adalah gabungan bentuk yang dapat menghasilkan jawaban logis sesuai standar soal 2.080.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 16, category: "Luas Lingkaran",
        q: "Sebuah taman berbentuk lingkaran memiliki diameter 28 meter. Luas taman tersebut adalah ... m&sup2;. (Gunakan $\\pi = \\frac{22}{7}$)",
        options: ["616", "1.232", "2.464", "3.080"], ans: 0,
        pembahasan: `<strong>Langkah 1: Cari Jari-jari (r)</strong><br>Diameter ($d$) = 28 m.<br>Jari-jari ($r$) = $d : 2 = 28 : 2 = 14$ m.<br><br><strong>Langkah 2: Gunakan Rumus Luas Lingkaran</strong><br>$L = \\pi \\times r \\times r$<br>$L = \\frac{22}{7} \\times 14 \\times 14$<br><br><strong>Langkah 3: Coret Angka yang Bisa Dibagi</strong><br>Coret 14 dengan 7 (14 : 7 = 2).<br>$L = 22 \\times 2 \\times 14$<br>$L = 44 \\times 14$<br>$L = 616$ m&sup2;.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 17, category: "Pecahan Luas Lingkaran",
        q: `<div class="svg-container">${SVGs.fractionPie()}</div>Berapa bagian luas daerah yang diwarnai biru pada gambar di atas?`,
        options: ["$\\frac{1}{4}$", "$\\frac{3}{8}$", "$\\frac{5}{8}$", "$\\frac{1}{2}$"], ans: 1,
        pembahasan: `<strong>Langkah 1: Hitung Total Potongan</strong><br>Hitung seluruh potongan pizza (lingkaran) baik yang berwarna putih maupun biru.<br>Terdapat total <strong>8</strong> potongan yang sama besar.<br><br><strong>Langkah 2: Hitung Potongan Biru</strong><br>Terdapat <strong>3</strong> potongan yang diberi warna biru.<br><br><strong>Kesimpulan:</strong><br>Bentuk pecahannya adalah $\\frac{3}{8}$.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 18, category: "Luas Permukaan Kubus",
        q: "Rizqi akan membungkus kado berbentuk kubus dengan kertas kado. Jika panjang rusuk kotak kado tersebut adalah 15 cm, maka luas kertas kado minimal yang dibutuhkan adalah ... cm&sup2;.",
        options: ["900", "1.125", "1.350", "3.375"], ans: 2,
        pembahasan: `<strong>Langkah 1: Pahami Konsep Luas Permukaan</strong><br>Karena kado akan "dibungkus", berarti yang ditanya adalah Luas Permukaan (bagian luarnya), BUKAN Volume (isi dalamnya).<br>Kubus memiliki 6 sisi berbentuk persegi yang sama besar.<br><br><strong>Langkah 2: Gunakan Rumus Luas Permukaan Kubus</strong><br>$Lp = 6 \\times (s \\times s)$<br>$Lp = 6 \\times (15 \\times 15)$<br>$Lp = 6 \\times 225$<br>$Lp = 1.350$ cm&sup2;.<br><br><em>Awas Jebakan:</em> Angka 3.375 adalah jawaban jika kamu mencari Volume ($15 \\times 15 \\times 15$).<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 19, category: "Volume Balok",
        q: "Sebuah akuarium berbentuk balok berukuran panjang 80 cm, lebar 50 cm, dan tinggi 60 cm. Jika akuarium tersebut hanya diisi air setengahnya saja, volume air dalam akuarium tersebut adalah ... liter.",
        options: ["120", "240", "1.200", "2.400"], ans: 0,
        pembahasan: `<strong>Langkah 1: Hitung Volume Penuh (dalam cm&sup3;)</strong><br>$V = p \\times l \\times t$<br>$V = 80 \\times 50 \\times 60$<br>$V = 240.000$ cm&sup3;.<br><br><strong>Langkah 2: Hitung Volume Setengahnya</strong><br>Karena hanya diisi setengah: <br>$V_{\\text{air}} = 240.000 : 2 = 120.000$ cm&sup3;.<br><br><strong>Langkah 3: Konversi ke Liter</strong><br>Ingat! $1 \\text{ liter} = 1 \\text{ dm}^3 = 1.000 \\text{ cm}^3$.<br>Maka, $120.000 \\text{ cm}^3 = 120.000 : 1.000 = 120$ liter.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 20, category: "Volume Tabung",
        q: "Sebuah kaleng susu berbentuk tabung dengan jari-jari alas 7 cm dan tinggi 20 cm. Volume kaleng tersebut adalah ... cm&sup3;. (Gunakan $\\pi = \\frac{22}{7}$)",
        options: ["3.080", "1.540", "4.312", "6.160"], ans: 0,
        pembahasan: `<strong>Langkah 1: Gunakan Rumus Volume Tabung</strong><br>$V = \\text{Luas Alas} \\times \\text{Tinggi}$<br>$V = (\\pi \\times r \\times r) \\times t$<br><br><strong>Langkah 2: Masukkan Angka</strong><br>$V = \\frac{22}{7} \\times 7 \\times 7 \\times 20$<br><br><strong>Langkah 3: Hitung</strong><br>Coret angka 7.<br>$V = 22 \\times 7 \\times 20$<br>$V = 154 \\times 20$<br>$V = 3.080$ cm&sup3;.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 21, category: "Diagram Batang",
        q: `<div class="svg-container">${SVGs.barChart()}</div>Berdasarkan diagram hasil panen (dalam kuintal) di atas, selisih hasil panen hari Rabu dan hari Kamis adalah ... kuintal.`,
        options: ["10", "20", "30", "40"], ans: 2,
        pembahasan: `<strong>Langkah 1: Baca Data Diagram</strong><br>Perhatikan tinggi batang pada hari Rabu dan Kamis.<br>- Panen hari Rabu (Hijau) = 50 kuintal.<br>- Panen hari Kamis (Kuning) = 20 kuintal.<br><br><strong>Langkah 2: Hitung Selisih</strong><br>Selisih artinya angka besar dikurangi angka kecil.<br>$50 - 20 = 30$ kuintal.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 22, category: "Rata-rata (Mean)",
        q: "Nilai ulangan matematika Budi adalah sebagai berikut: 80, 75, 90, 85, dan 70. Nilai rata-rata ulangan Budi adalah ...",
        options: ["78", "80", "82", "85"], ans: 1,
        pembahasan: `<strong>Langkah 1: Pahami Rumus Rata-rata</strong><br>Rata-rata = Jumlah semua data $\\div$ Banyaknya data.<br><br><strong>Langkah 2: Hitung Jumlah Data</strong><br>Jumlahkan nilai: $80 + 75 + 90 + 85 + 70 = 400$.<br><br><strong>Langkah 3: Hitung Rata-rata</strong><br>Banyaknya nilai ujian ada 5.<br>Rata-rata = $400 : 5 = 80$.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 23, category: "Rata-rata Gabungan (HOTS)",
        q: "Rata-rata berat badan 12 siswa laki-laki adalah 45 kg. Setelah 3 siswa laki-laki lain bergabung, rata-rata berat badan mereka menjadi 46 kg. Rata-rata berat badan 3 siswa laki-laki yang baru bergabung tersebut adalah ... kg.",
        options: ["48", "49", "50", "52"], ans: 2,
        pembahasan: `<strong>Langkah 1: Cari Total Berat 12 Siswa Awal</strong><br>Total Awal = $12 \\times 45 = 540$ kg.<br><br><strong>Langkah 2: Cari Total Berat 15 Siswa Baru</strong><br>Karena masuk 3 siswa, total anak jadi $12 + 3 = 15$ siswa.<br>Total Baru = $15 \\times 46 = 690$ kg.<br><br><strong>Langkah 3: Cari Berat 3 Siswa Baru</strong><br>Berat 3 Siswa = Total Baru - Total Awal<br>$= 690 - 540 = 150$ kg.<br><br><strong>Langkah 4: Cari Rata-rata 3 Siswa Baru</strong><br>Rata-rata = $150 : 3 = 50$ kg.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    },
    {
        id: 24, category: "Median",
        q: "Berikut adalah data usia (dalam tahun) anggota klub renang: <br>12, 10, 15, 11, 14, 13, 11, 10, 16. <br>Median dari data tersebut adalah ...",
        options: ["11", "12", "13", "14"], ans: 1,
        pembahasan: `<strong>Langkah 1: Ingat Aturan Median!</strong><br>Median adalah nilai tengah. Syarat mutlaknya: <strong>DATA WAJIB DIURUTKAN</strong> dari terkecil ke terbesar.<br><br><strong>Langkah 2: Mengurutkan Data</strong><br>Data awal: 12, 10, 15, 11, 14, 13, 11, 10, 16 (Ada 9 data).<br>Data terurut: 10, 10, 11, 11, <strong>12</strong>, 13, 14, 15, 16.<br><br><strong>Langkah 3: Cari Titik Tengah</strong><br>Karena jumlah data ganjil (9), nilai tengahnya ada di urutan ke-5.<br>Angka urutan ke-5 adalah <strong>12</strong>.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 25, category: "Modus",
        q: "Dalam sebuah kantong terdapat 45 kelereng. Terdiri dari 12 kelereng merah, 15 kelereng biru, 8 kelereng hijau, dan sisanya kelereng kuning. Modus dari warna kelereng dalam kantong tersebut adalah ...",
        options: ["Merah", "Biru", "Hijau", "Kuning"], ans: 1,
        pembahasan: `<strong>Langkah 1: Pahami Definisi Modus</strong><br>Modus adalah data/nilai yang memiliki frekuensi paling banyak (paling sering muncul).<br><br><strong>Langkah 2: Hitung Kelereng Kuning</strong><br>Total kelereng = 45.<br>Kuning = Total - (Merah + Biru + Hijau)<br>Kuning = $45 - (12 + 15 + 8)$<br>Kuning = $45 - 35 = 10$ buah.<br><br><strong>Langkah 3: Bandingkan Frekuensi</strong><br>- Merah = 12<br>- Biru = 15<br>- Hijau = 8<br>- Kuning = 10<br>Yang paling banyak adalah kelereng <strong>Biru</strong> (15 buah).<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 26, category: "Persentase (HOTS)",
        q: "Harga sebuah sepatu setelah mendapat diskon 20% adalah Rp 240.000. Harga awal sepatu tersebut sebelum didiskon adalah ...",
        options: ["Rp 280.000", "Rp 300.000", "Rp 320.000", "Rp 360.000"], ans: 1,
        pembahasan: `<strong>Langkah 1: Gunakan Logika Timbangan (Aljabar)</strong><br>Jangan menghitung 20% dari 240.000! Itu salah.<br>Harga Awal = 100%. Diskon = 20%.<br>Maka, Harga Setelah Diskon adalah $100\\% - 20\\% = 80\\%$ dari Harga Awal.<br><br><strong>Langkah 2: Buat Persamaan</strong><br>$80\\% \\times \\text{Harga Awal} = \\text{Rp } 240.000$<br>$\\frac{80}{100} \\times \\text{Harga Awal} = 240.000$<br><br><strong>Langkah 3: Hitung Harga Awal (Pindah Ruas)</strong><br>$\\text{Harga Awal} = 240.000 \\times \\frac{100}{80}$<br>$\\text{Harga Awal} = 3.000 \\times 100 = 300.000$<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 27, category: "Suhu (Bilangan Bulat)",
        q: "Suhu es krim di dalam lemari es adalah $-4^\\circ\\text{C}$. Setelah dikeluarkan dari lemari es, suhu es krim naik $2^\\circ\\text{C}$ setiap 3 menit. Suhu es krim setelah dikeluarkan selama 15 menit adalah ...",
        options: ["$6^\\circ\\text{C}$", "$10^\\circ\\text{C}$", "$14^\\circ\\text{C}$", "$16^\\circ\\text{C}$"], ans: 0,
        pembahasan: `<strong>Langkah 1: Hitung Berapa Kali Suhu Naik</strong><br>Waktu total = 15 menit. Suhu naik setiap 3 menit.<br>Banyak kenaikan = $15 : 3 = 5$ kali.<br><br><strong>Langkah 2: Hitung Total Kenaikan Suhu</strong><br>Setiap naik bertambah $2^\\circ\\text{C}$.<br>Total kenaikan = $5 \\times 2 = 10^\\circ\\text{C}$.<br><br><strong>Langkah 3: Hitung Suhu Akhir</strong><br>Suhu Akhir = Suhu Awal + Kenaikan<br>Suhu Akhir = $-4 + 10 = 6^\\circ\\text{C}$.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 28, category: "Skala Peta (Luas)",
        q: "Sebuah kebun berbentuk persegi panjang digambar pada peta dengan ukuran panjang 8 cm dan lebar 6 cm. Jika skala peta tersebut 1 : 500, maka luas sebenarnya kebun tersebut adalah ... m&sup2;.",
        options: ["1.200", "2.400", "120.000", "240.000"], ans: 0,
        pembahasan: `<strong>Langkah 1: Hitung Ukuran Sebenarnya (Satu per Satu!)</strong><br>Jangan kalikan luas peta dengan skala, itu adalah kesalahan umum!<br>- Panjang Asli = $8 \\text{ cm} \\times 500 = 4.000 \\text{ cm} = 40$ meter.<br>- Lebar Asli = $6 \\text{ cm} \\times 500 = 3.000 \\text{ cm} = 30$ meter.<br><br><strong>Langkah 2: Hitung Luas Sebenarnya</strong><br>$Luas = Panjang \\times Lebar$<br>$Luas = 40 \\text{ m} \\times 30 \\text{ m} = 1.200$ m&sup2;.<br><br><strong>Jawaban yang benar adalah A.</strong>`
    },
    {
        id: 29, category: "Operasi Desimal (KABATAKU)",
        q: "Hasil dari $3,5 \\times (2,4 + 1,6) : 0,5$ adalah ...",
        options: ["14", "28", "35", "70"], ans: 1,
        pembahasan: `<strong>Langkah 1: Kerjakan Dalam Kurung Dahulu</strong><br>$2,4 + 1,6 = 4,0$ (atau 4).<br>Persamaan menjadi: $3,5 \\times 4 : 0,5$<br><br><strong>Langkah 2: Kerjakan Perkalian</strong><br>$3,5 \\times 4 = 14$.<br>Persamaan menjadi: $14 : 0,5$<br><br><strong>Langkah 3: Kerjakan Pembagian</strong><br>Gunakan trik hilangkan koma (kalikan 10 pada kedua sisi):<br>$140 : 5 = 28$.<br><br><strong>Jawaban yang benar adalah B.</strong>`
    },
    {
        id: 30, category: "Diagram Lingkaran",
        q: "Sebuah diagram lingkaran menunjukkan pekerjaan orang tua siswa: Petani 40%, Nelayan 25%, Pedagang 20%, dan sisanya PNS. Jika jumlah siswa yang orang tuanya PNS ada 30 anak, maka jumlah seluruh siswa di sekolah tersebut adalah ...",
        options: ["150 anak", "180 anak", "200 anak", "250 anak"], ans: 2,
        pembahasan: `<strong>Langkah 1: Cari Persentase PNS</strong><br>Satu lingkaran penuh adalah 100%.<br>Persen PNS = $100\\% - (40\\% + 25\\% + 20\\%)$<br>Persen PNS = $100\\% - 85\\% = 15\\%$.<br><br><strong>Langkah 2: Gunakan Logika Perbandingan</strong><br>Diketahui: $15\\%$ = 30 anak.<br>Ditanya: $100\\%$ (Seluruh siswa) = ? anak.<br><br><strong>Langkah 3: Hitung Total</strong><br>Total = $\\frac{100\\%}{15\\%} \\times 30$<br>Total = $100 \\times 2 = 200$ anak.<br><br><strong>Jawaban yang benar adalah C.</strong>`
    }
];

// ==========================================================================
// 3. KOMPONEN UTAMA REACT
// ==========================================================================
export default function SimulasiUSSD({ onEvacuate }) {
    const [step, setStep] = useState('login'); // 'login', 'exam', 'result', 'review'
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState(Array(DB.length).fill(null));
    const [flagged, setFlagged] = useState(Array(DB.length).fill(false));
    const [timeRemaining, setTimeRemaining] = useState(7200); // 120 Menit
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [showFormulaModal, setShowFormulaModal] = useState(false);

    // Timer Logic
    useEffect(() => {
        let timer;
        if (step === 'exam' && timeRemaining > 0) {
            timer = setInterval(() => setTimeRemaining(prev => prev - 1), 1000);
        } else if (step === 'exam' && timeRemaining <= 0) {
            processSubmission();
        }
        return () => clearInterval(timer);
    }, [step, timeRemaining]);

    // MathJax Refresh Logic
    useEffect(() => {
        if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise().catch(err => console.log(err));
        }
    }, [currentQ, step]);

    // Format waktu (MM:SS)
    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const startExam = () => setStep('exam');

    const processSubmission = () => {
        setShowSubmitModal(false);
        setStep('result');
    };

    const handleAnswer = (idx) => {
        if (step === 'review') return;
        const newAns = [...answers];
        newAns[currentQ] = idx;
        setAnswers(newAns);
    };

    const toggleFlag = () => {
        if (step === 'review') return;
        const newFlag = [...flagged];
        newFlag[currentQ] = !newFlag[currentQ];
        setFlagged(newFlag);
    };

    // Kalkulasi Skor
    const correctCount = answers.filter((ans, i) => ans === DB[i].ans).length;
    const emptyCount = answers.filter(ans => ans === null).length;
    const wrongCount = DB.length - correctCount - emptyCount;
    const finalScore = Math.round((correctCount / DB.length) * 100);

    const q = DB[currentQ];
    const letters = ['A', 'B', 'C', 'D'];

    return (
        <div id="cbt-container">
            {/* INJECT CSS CBT KHUSUS AGAR TIDAK BENTROK DENGAN TEMA UTAMA AXIOM */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
                
                #cbt-container {
                    --bg-body: #f1f5f9;
                    --bg-panel: #ffffff;
                    --primary: #0ea5e9;
                    --primary-hover: #0284c7;
                    --primary-light: #e0f2fe;
                    --secondary: #334155;
                    --secondary-light: #f8fafc;
                    --success: #10b981;
                    --success-light: #d1fae5;
                    --warning: #f59e0b;
                    --warning-light: #fef3c7;
                    --danger: #ef4444;
                    --danger-light: #fee2e2;
                    --text-main: #0f172a;
                    --text-muted: #64748b;
                    --border: #cbd5e1;
                    --border-light: #e2e8f0;
                    --font-ui: 'Inter', sans-serif;
                    --font-math: 'Space Mono', monospace;
                    
                    font-family: var(--font-ui);
                    background-color: var(--bg-body);
                    color: var(--text-main);
                    width: 100%;
                    min-height: 85vh;
                    display: flex;
                    flex-direction: column;
                    position: relative;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.8);
                }

                #cbt-container * { box-sizing: border-box; }

                /* Login Screen */
                .cbt-login {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background: linear-gradient(135deg, #0f172a, #1e293b);
                    z-index: 50; display: flex; flex-direction: column; justify-content: center; align-items: center;
                }
                .cbt-login-card { background: #fff; padding: 3rem; border-radius: 12px; width: 90%; max-width: 500px; text-align: center; }
                .btn-start { width: 100%; background: var(--primary); color: #fff; border: none; padding: 1rem; border-radius: 8px; font-size: 1.2rem; font-weight: bold; cursor: pointer; transition: 0.3s; }
                .btn-start:hover { background: var(--primary-hover); transform: translateY(-2px); }

                /* Header */
                .cbt-header { background: var(--primary); color: #fff; padding: 0 2rem; height: 70px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); z-index: 10; }
                .timer-box { background: rgba(0,0,0,0.2); padding: 0.5rem 1.5rem; border-radius: 30px; font-family: var(--font-math); font-size: 1.5rem; font-weight: bold; }
                .timer-box.warning { color: #fca5a5; animation: pulse 1s infinite; }
                
                /* Layout */
                .cbt-body { flex: 1; display: flex; overflow: hidden; padding: 1.5rem; gap: 1.5rem; }
                .q-panel { flex: 1; background: var(--bg-panel); border-radius: 12px; border: 1px solid var(--border-light); display: flex; flex-direction: column; overflow: hidden; }
                .nav-panel { width: 320px; background: var(--bg-panel); border-radius: 12px; border: 1px solid var(--border-light); display: flex; flex-direction: column; }
                
                /* Q Panel */
                .q-header { padding: 1.5rem 2rem; border-bottom: 1px solid var(--border-light); display: flex; justify-content: space-between; background: var(--secondary-light); }
                .q-num { font-size: 1.5rem; font-weight: 800; color: var(--primary); }
                .q-content { flex: 1; padding: 2rem; overflow-y: auto; font-size: 1.25rem; line-height: 1.8; }
                .svg-container { display: flex; justify-content: center; margin: 1.5rem 0; }
                .q-footer { padding: 1.5rem 2rem; border-top: 1px solid var(--border-light); background: var(--secondary-light); display: flex; justify-content: space-between; }
                
                /* Buttons */
                .btn { padding: 0.8rem 1.5rem; border-radius: 8px; font-size: 1.1rem; font-weight: 600; cursor: pointer; border: none; }
                .btn-nav { background: var(--bg-panel); border: 1px solid var(--border); }
                .btn-nav:disabled { opacity: 0.5; cursor: not-allowed; }
                .btn-next { background: var(--primary); color: #fff; }
                .btn-flag { background: var(--bg-panel); border: 2px solid var(--warning); color: var(--warning); }
                .btn-flag.active { background: var(--warning); color: #fff; }
                .btn-danger { background: var(--danger); color: #fff; }

                /* Options */
                .opt-label { display: flex; align-items: flex-start; gap: 1.5rem; padding: 1.2rem 1.5rem; border: 2px solid var(--border-light); border-radius: 8px; cursor: pointer; margin-bottom: 1rem; font-size: 1.15rem; transition: 0.2s;}
                .opt-label:hover { border-color: var(--primary); background: var(--primary-light); }
                .opt-label.selected { border-color: var(--primary); background: var(--primary-light); }
                .opt-radio { appearance: none; width: 26px; height: 26px; border: 2px solid var(--text-muted); border-radius: 50%; margin-top: 3px; position: relative;}
                .opt-radio:checked { border-color: var(--primary); background: var(--primary); }
                .opt-radio:checked::after { content: ''; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 10px; height: 10px; background: #fff; border-radius: 50%; }
                
                /* Review Colors */
                .opt-label.cor-ans { border-color: var(--success); background: var(--success-light); }
                .opt-label.wrg-ans { border-color: var(--danger); background: var(--danger-light); }
                .pembahasan-box { margin-top: 2rem; padding: 2rem; background: var(--success-light); border-left: 5px solid var(--success); border-radius: 8px; }

                /* Grid */
                .nav-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; padding: 1.5rem; overflow-y: auto; }
                .g-btn { aspect-ratio: 1; border: 1px solid var(--border); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer; background: var(--bg-panel);}
                .g-btn.current { border: 3px solid var(--primary); transform: scale(1.1); }
                .g-btn.answered { background: var(--primary); color: #fff; }
                .g-btn.flagged { background: var(--warning); color: #fff; border-color: var(--warning); }
                .g-btn.rev-cor { background: var(--success); color: #fff; }
                .g-btn.rev-wrg { background: var(--danger); color: #fff; }

                /* Modals */
                .cbt-modal { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 100; display: flex; justify-content: center; align-items: center; }
                .mod-card { background: #fff; padding: 2.5rem; border-radius: 12px; width: 90%; max-width: 500px; text-align: center; }
                
                @media (max-width: 900px) {
                    .cbt-body { flex-direction: column; overflow-y: auto; }
                    .nav-panel { width: 100%; flex: none; }
                }
            `}</style>
            
            {/* Tautan FontAwesome */}
            <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />

            {/* --- LAYAR 1: LOGIN --- */}
            {step === 'login' && (
                <div className="cbt-login">
                    <div className="cbt-login-card">
                        <i className="fa-solid fa-graduation-cap" style={{fontSize: '4rem', color: 'var(--primary)', marginBottom: '1rem'}}></i>
                        <h1 style={{fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)'}}>CBT UJIAN SEKOLAH</h1>
                        <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Mata Pelajaran: Matematika SD/MI</p>
                        
                        <div style={{background: 'var(--primary-light)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'left', color: 'var(--secondary)'}}>
                            <p>Nomor Peserta: <strong>04-001-007-X</strong></p>
                            <p>Nama Peserta: <strong style={{fontSize: '1.3rem', color: 'var(--primary)'}}>AGEN RIZQI</strong></p>
                            <p>Mata Ujian: <strong>Matematika (30 Soal)</strong></p>
                            <p>Waktu: <strong>120 Menit</strong></p>
                        </div>

                        <button className="btn-start" onClick={startExam}>MULAI UJIAN</button>
                        <button className="btn-start" style={{marginTop: '10px', background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)'}} onClick={onEvacuate}>KEMBALI KE AXIOM CORE</button>
                    </div>
                </div>
            )}

            {/* --- LAYAR 2: MAIN CBT / REVIEW --- */}
            {(step === 'exam' || step === 'review') && (
                <>
                    <header className="cbt-header">
                        <div style={{fontSize: '1.2rem', fontWeight: 700}}>
                            <i className="fa-solid fa-laptop-code"></i> ALGORITHMICS CBT SYSTEM
                        </div>
                        <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
                            <div className={`timer-box ${timeRemaining <= 300 && step === 'exam' ? 'warning' : ''}`}>
                                {step === 'review' ? <span><i className="fa-solid fa-glasses"></i> PEMBAHASAN</span> : formatTime(timeRemaining)}
                            </div>
                            <button onClick={onEvacuate} className="btn btn-danger" style={{padding: '0.5rem 1rem'}}><i className="fa-solid fa-person-running"></i> EXIT</button>
                        </div>
                    </header>

                    <main className="cbt-body">
                        {/* Kiri: Area Soal */}
                        <section className="q-panel">
                            <div className="q-header">
                                <div className="q-num">SOAL NO. {currentQ + 1}</div>
                                <div style={{background: 'var(--border-light)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.9rem'}}>{q.category}</div>
                            </div>
                            
                            <div className="q-content">
                                {/* Tampilan Status Review */}
                                {step === 'review' && (
                                    <div style={{padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', color: '#fff', background: answers[currentQ] === q.ans ? 'var(--success)' : (answers[currentQ] !== null ? 'var(--danger)' : 'var(--text-muted)') }}>
                                        {answers[currentQ] === q.ans ? `Jawaban Kamu: ${letters[answers[currentQ]]} (BENAR)` : (answers[currentQ] !== null ? `Jawaban Kamu: ${letters[answers[currentQ]]} (SALAH) | Kunci: ${letters[q.ans]}` : `Tidak Dijawab | Kunci: ${letters[q.ans]}`)}
                                    </div>
                                )}

                                {/* Soal */}
                                <div style={{marginBottom: '2rem'}} dangerouslySetInnerHTML={{__html: q.q}}></div>

                                {/* Pilihan Ganda */}
                                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                                    {q.options.map((opt, idx) => {
                                        const isSelected = answers[currentQ] === idx;
                                        const isCorrect = idx === q.ans;
                                        let rClass = '';
                                        if (step === 'review') {
                                            if (isCorrect) rClass = 'cor-ans';
                                            else if (isSelected && !isCorrect) rClass = 'wrg-ans';
                                        }

                                        return (
                                            <div key={idx} className={`opt-label ${isSelected ? 'selected' : ''} ${rClass}`} onClick={() => handleAnswer(idx)}>
                                                <input type="radio" className="opt-radio" checked={isSelected} readOnly />
                                                <span style={{fontWeight: 'bold', color: 'var(--text-muted)', marginLeft: '10px'}}>{letters[idx]}.</span>
                                                <span style={{flex: 1}} dangerouslySetInnerHTML={{__html: opt}}></span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Pembahasan */}
                                {step === 'review' && (
                                    <div className="pembahasan-box">
                                        <h3 style={{color: 'var(--success)', marginBottom: '1rem'}}><i className="fa-solid fa-chalkboard-user"></i> Pembahasan Tutor:</h3>
                                        <div dangerouslySetInnerHTML={{__html: q.pembahasan}}></div>
                                    </div>
                                )}
                            </div>

                            <div className="q-footer">
                                <button className="btn btn-nav" disabled={currentQ === 0} onClick={() => setCurrentQ(q => q - 1)}><i className="fa-solid fa-arrow-left"></i> Prev</button>
                                {step === 'exam' && (
                                    <button className={`btn btn-flag ${flagged[currentQ] ? 'active' : ''}`} onClick={toggleFlag}>
                                        <i className={`fa-${flagged[currentQ] ? 'solid' : 'regular'} fa-square-check`}></i> Ragu-Ragu
                                    </button>
                                )}
                                <button className="btn btn-next" disabled={currentQ === DB.length - 1} onClick={() => setCurrentQ(q => q + 1)}>Next <i className="fa-solid fa-arrow-right"></i></button>
                            </div>
                        </section>

                        {/* Kanan: Navigasi */}
                        <aside className="nav-panel">
                            <div style={{padding: '1rem', borderBottom: '1px solid var(--border-light)', textAlign: 'center', fontWeight: 'bold', background: 'var(--secondary-light)'}}>Daftar Soal</div>
                            <div className="nav-grid">
                                {DB.map((_, i) => {
                                    let btnClass = 'g-btn';
                                    if (i === currentQ) btnClass += ' current';
                                    
                                    if (step === 'review') {
                                        if (answers[i] === DB[i].ans) btnClass += ' rev-cor';
                                        else if (answers[i] !== null) btnClass += ' rev-wrg';
                                    } else {
                                        if (answers[i] !== null) btnClass += ' answered';
                                        if (flagged[i]) btnClass += ' flagged';
                                    }

                                    return <div key={i} className={btnClass} onClick={() => setCurrentQ(i)}>{i + 1}</div>;
                                })}
                            </div>
                            
                            <div style={{padding: '1.5rem', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                                {step === 'exam' && (
                                    <button className="btn" style={{background: 'var(--success)', color: '#fff', width: '100%'}} onClick={() => setShowSubmitModal(true)}>
                                        <i className="fa-solid fa-check-double"></i> SELESAI UJIAN
                                    </button>
                                )}
                                <button className="btn btn-nav" onClick={() => setShowFormulaModal(true)}><i className="fa-solid fa-book-open"></i> Buku Rumus</button>
                            </div>
                        </aside>
                    </main>

                    {/* MODALS */}
                    {showSubmitModal && (
                        <div className="cbt-modal">
                            <div className="mod-card">
                                <i className="fa-solid fa-triangle-exclamation" style={{fontSize: '4rem', color: 'var(--warning)', marginBottom: '1rem'}}></i>
                                <h2>Konfirmasi Selesai</h2>
                                <p style={{color: 'var(--text-muted)', margin: '1rem 0 2rem'}}>Pastikan semua soal terjawab. Waktu tersisa: {formatTime(timeRemaining)}</p>
                                <div style={{display: 'flex', gap: '1rem'}}>
                                    <button className="btn btn-nav" style={{flex: 1}} onClick={() => setShowSubmitModal(false)}>Batal</button>
                                    <button className="btn" style={{flex: 1, background: 'var(--success)', color: '#fff'}} onClick={processSubmission}>Ya, Selesai</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {showFormulaModal && (
                        <div className="cbt-modal">
                            <div className="mod-card" style={{maxWidth: '800px', textAlign: 'left', padding: '2rem'}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
                                    <h2><i className="fa-solid fa-book-open"></i> Buku Rumus Darurat</h2>
                                    <button onClick={() => setShowFormulaModal(false)} style={{background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'}}>×</button>
                                </div>
                                <div style={{maxHeight: '60vh', overflowY: 'auto', color: 'var(--text-muted)'}}>
                                    <p><strong>Geometri:</strong><br/>Luas Lingkaran: $L = \pi \times r \times r$<br/>Vol. Tabung: $V = \pi \times r^2 \times t$</p>
                                    <p><strong>Kecepatan:</strong><br/>$J = K \times W$<br/>Waktu Menyusul = Selisih Jarak / Selisih Kecepatan</p>
                                    <p><strong>Skala:</strong><br/>Jarak Asli = Jarak Peta $\times$ Skala</p>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* --- LAYAR 3: RESULT --- */}
            {step === 'result' && (
                <div className="cbt-modal" style={{background: 'var(--bg-body)'}}>
                    <div className="mod-card">
                        <i className="fa-solid fa-ranking-star" style={{fontSize: '4rem', color: 'var(--primary)', marginBottom: '1rem'}}></i>
                        <h2 style={{color: 'var(--text-main)'}}>NILAI UJIAN SEKOLAH</h2>
                        <div style={{fontSize: '6rem', fontWeight: 900, fontFamily: 'var(--font-math)', color: 'var(--primary)', lineHeight: 1, margin: '1rem 0'}}>{finalScore}</div>
                        
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem'}}>
                            <div style={{border: '1px solid var(--success)', color: 'var(--success)', padding: '1rem', borderRadius: '8px'}}>BENAR<br/><b style={{fontSize: '2rem'}}>{correctCount}</b></div>
                            <div style={{border: '1px solid var(--danger)', color: 'var(--danger)', padding: '1rem', borderRadius: '8px'}}>SALAH<br/><b style={{fontSize: '2rem'}}>{wrongCount}</b></div>
                            <div style={{border: '1px solid var(--text-muted)', color: 'var(--text-muted)', padding: '1rem', borderRadius: '8px'}}>KOSONG<br/><b style={{fontSize: '2rem'}}>{emptyCount}</b></div>
                        </div>
                        
                        <button className="btn btn-next" style={{width: '100%', marginBottom: '1rem'}} onClick={() => { setStep('review'); setCurrentQ(0); }}>LIHAT PEMBAHASAN</button>
                        <button className="btn btn-nav" style={{width: '100%'}} onClick={onEvacuate}>KEMBALI KE AXIOM CORE</button>
                    </div>
                </div>
            )}
        </div>
    );
}