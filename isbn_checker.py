"""Pemeriksa format dan digit pemeriksa ISBN. Jalankan dengan Python 3."""
import re


def cek_isbn(teks):
    kode = re.sub(r"[\s-]", "", teks).upper()
    if re.fullmatch(r"[0-9]{9}[0-9X]", kode):
        bobot = list(range(10, 0, -1))
        modulus = 11
    elif re.fullmatch(r"97[89][0-9]{10}", kode):
        bobot = [1, 3] * 6 + [1]
        modulus = 10
    else:
        raise ValueError("Gunakan ISBN-10 (X hanya di akhir) atau ISBN-13 berawalan 978 atau 979.")

    angka = [10 if c == "X" else int(c) for c in kode]
    kali = [a * b for a, b in zip(angka, bobot)]
    jumlah = sum(kali)
    sisa = jumlah % modulus
    # Bobot digit terakhir selalu 1.
    cek = (-sum(kali[:-1])) % modulus
    digit = "X" if cek == 10 else str(cek)
    print(f"ISBN-{len(kode)}   {kode}")
    for label, baris in [("Digit", kode), ("Bobot", bobot), ("Hasil", kali)]:
        print(f"{label:7}", " ".join(f"{x:>2}" for x in baris))
    if kode.endswith("X"):
        print("X bernilai 10.")
    print(f"Jumlah = {jumlah}")
    print(f"{jumlah} mod {modulus} = {sisa}")
    print("ISBN VALID" if sisa == 0 else "ISBN TIDAK VALID")
    if sisa:
        print("Jika digit sebelumnya benar, digit terakhir seharusnya", digit)
    return sisa == 0


if __name__ == "__main__":
    while True:
        try:
            teks = input("Masukkan ISBN (Enter untuk keluar): ")
            if not teks:
                break
            cek_isbn(teks)
        except ValueError as error:
            print("Format salah.", error)
        except EOFError:
            break
