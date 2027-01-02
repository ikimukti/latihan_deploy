# latihan_deploy

Latihan deploy situs statis (2023): halaman profil dan blog dengan HTML, CSS, dan JavaScript vanilla, tanpa build step dan tanpa dependensi.

## Status

Repo latihan/personal. Isi terakhir sebelum audit 2026-12-28 adalah commit 2023-09-19; target deploy/hosting dan URL produksi tidak tercatat di repo ini, jadi tidak diklaim di sini.

## Isi

- `index.html` — halaman profil; form edit profil bekerja di sisi klien dan nilai awal bisa diisi lewat parameter URL (`nama`, `role`, `availability` (varian lama `Availability` tetap diterima), `usia`, `lokasi`, `experience`, `email`).
- `blog.html` — halaman blog contoh (isi masih lorem ipsum).
- `asset/css/styleVALUEJS.css` — stylesheet bersama kedua halaman.
- `asset/image/download.jpeg` — foto profil.
- `asset/js/profile-logic.js` — logika murni form/parameter URL (teruji).
- `tests/profile-logic.test.js` — test `node --test tests/profile-logic.test.js` (tanpa dependensi).
- `.woodpecker.yaml` — CI Woodpecker: pemeriksaan statis + `node --test`.
  CI ini **bukan deploy**: target hosting/URL produksi belum diputuskan
  pemilik (issue #8), jadi tidak ada klaim situs ter-deploy.

## Menjalankan lokal

Sajikan folder ini dengan static file server apa pun, lalu buka `index.html`, misalnya:

```bash
node --test tests/profile-logic.test.js          # test logika form/parameter URL
python3 -m http.server 8000
# buka http://localhost:8000/
```

## Lisensi

MIT — lihat [LICENSE](LICENSE).
