# AGENTS.md — latihan_deploy

Repo latihan deploy situs statis: `index.html` (profil + form edit sisi klien), `blog.html` (blog contoh), satu stylesheet bersama `asset/css/styleVALUEJS.css`, tanpa build step dan tanpa dependensi.

## Aturan kerja

- Jangan mengarang target deploy, URL produksi, atau status proyek; yang tidak terbukti dari isi repo ditulis sebagai belum terverifikasi.
- Nilai dari parameter URL dan input form ditulis ke DOM dengan `textContent`, tidak pernah `innerHTML` (pencegahan DOM XSS).
- Jangan commit secret/token/kredensial atau file metadata OS (`.DS_Store` sudah di `.gitignore`).
- Satu stylesheet dipakai dua halaman: aturan generik (`nav`, `body`, reset) mengenai kedua halaman, periksa dampaknya ke `index.html` dan `blog.html` sekaligus.
- Pesan commit menjelaskan maksud perubahan (bukan "push commit"/"adsdasd" seperti riwayat lama).

## Verifikasi

```bash
python3 -m http.server 8000   # lalu buka index.html dan blog.html
grep -rn innerHTML index.html blog.html   # harus kosong
```

CI Woodpecker (`.woodpecker.yaml`) menjalankan pemeriksaan statis ringan yang sama.
