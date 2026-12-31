## Ringkasan perubahan

<!-- Apa yang diubah dan kenapa. -->

## Bukti (wajib)

- File/baris yang diubah:
- Cara memeriksa: sajikan folder ini (`python3 -m http.server 8000`), buka `index.html` dan `blog.html`
- Hasil pemeriksaan (termasuk grep `innerHTML` harus kosong):

## Checklist

- [ ] Nilai dari URL/input form ditulis dengan `textContent`, bukan `innerHTML`
- [ ] Perubahan `asset/css/styleVALUEJS.css` diperiksa dampaknya ke kedua halaman
- [ ] Tidak ada secret/token/file metadata OS (`.DS_Store`) yang ikut tercommit
- [ ] Pesan commit menjelaskan maksud perubahan
