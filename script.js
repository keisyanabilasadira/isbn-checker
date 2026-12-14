function cekIsbn() {
    const hasil = document.getElementById("hasil");

    // hapus strip dan spasi, huruf x dijadikan besar
    const kode = document.getElementById("isbn").value.replace(/[-\s]/g, "").toUpperCase();

    if (kode === "") {
        hasil.innerHTML = '<p class="status salah">ISBN belum diisi!</p>';
        return;
    }

    // tentukan ISBN-10 atau ISBN-13 dari panjangnya
    let jenis = "";
    if (kode.length === 10 && /^[0-9]{9}[0-9X]$/.test(kode)) {
        jenis = "ISBN-10";
    } else if (kode.length === 13 && /^[0-9]{13}$/.test(kode)) {
        jenis = "ISBN-13";
    } else {
        hasil.innerHTML = '<p class="status salah">Format salah. ISBN harus 10 atau 13 digit (X hanya boleh di akhir ISBN-10).</p>';
        return;
    }

    // siapkan bobot dan modulus sesuai jenisnya
    let modulus;
    const bobot = [];
    if (jenis === "ISBN-10") {
        modulus = 11;
        for (let i = 0; i < 10; i++) {
            bobot.push(10 - i);      // 10, 9, 8, ... 1
        }
    } else {
        modulus = 10;
        for (let i = 0; i < 13; i++) {
            if (i % 2 === 0) {
                bobot.push(1);       // posisi ganjil bobot 1
            } else {
                bobot.push(3);       // posisi genap bobot 3
            }
        }
    }

    // kalikan tiap digit dengan bobotnya lalu jumlahkan
    let jumlah = 0;
    const daftar = [];
    for (let i = 0; i < kode.length; i++) {
        let angka = kode[i] === "X" ? 10 : Number(kode[i]);
        jumlah += angka * bobot[i];
        daftar.push(angka + "×" + bobot[i]);
    }

    const sisa = jumlah % modulus;

    // tampilkan hasil
    let teks = "";
    if (sisa === 0) {
        teks += '<p class="status valid">' + jenis + " VALID</p>";
    } else {
        teks += '<p class="status salah">' + jenis + " TIDAK VALID</p>";
    }

    teks += '<div class="langkah">';
    teks += "Langkah 1: kalikan tiap digit dengan bobotnya<br>";
    teks += daftar.join(" + ") + "<br><br>";
    teks += "Langkah 2: jumlahkan = <b>" + jumlah + "</b><br><br>";
    teks += "Langkah 3: " + jumlah + " mod " + modulus + " = <b>" + sisa + "</b><br>";

    if (sisa === 0) {
        teks += "Sisanya 0, jadi ISBN ini valid.";
    } else {
        teks += "Sisanya bukan 0, jadi ISBN ini tidak valid.<br>";

        // cari digit terakhir yang seharusnya
        const jumlahAwal = jumlah - (kode[kode.length - 1] === "X" ? 10 : Number(kode[kode.length - 1])) * bobot[bobot.length - 1];
        for (let d = 0; d <= 10; d++) {
            if ((jumlahAwal + d * bobot[bobot.length - 1]) % modulus === 0) {
                teks += "Digit terakhir yang benar seharusnya: <b>" + (d === 10 ? "X" : d) + "</b>";
                break;
            }
        }
    }
    teks += "</div>";

    hasil.innerHTML = teks;
}
