# Berkontribusi — latihan_deploy

Repo ini latihan/personal; kontribusi berupa perbaikan kecil yang terbukti dipersilakan lewat issue/PR.

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000/ (index.html) dan /blog.html
```

Tidak ada build step dan tidak ada dependensi yang perlu dipasang.

## Menulis issue

Wajib sertakan bukti yang bisa dicek ulang: path file dan nomor baris, potongan kode/output, hash commit, atau langkah reproduksi. Klaim tanpa bukti dilabeli "kandidat". Jangan tempel nilai secret/token; cukup sebut file/baris dan jenisnya.

## Perubahan kode

- Tulis nilai pengguna/URL ke DOM dengan `textContent`, bukan `innerHTML`.
- Periksa kedua halaman bila mengubah `asset/css/styleVALUEJS.css` (stylesheet bersama).
- Pesan commit menjelaskan maksud perubahan.
