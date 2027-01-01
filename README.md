# Portofolio Zecht

Satu halaman: pembuka (foto menghadap monitor berisi 3 proyek teratas, scroll atau klik untuk zoom masuk),
monitor dengan 7 proyek, pita teks, Experience (`git log --career`), dan Get in touch.
Situs statis: Next.js (App Router, TypeScript), Tailwind CSS, GSAP (ScrollTrigger, Flip).
Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek sebelum deploy
```

Untuk mencoba dari HP (satu Wi-Fi): `npm run build && npm start`, lalu buka `http://<IP-komputer>:3000`.

## Mengubah isi

- Semua teks, warna, proyek, riwayat karier, dan kontak ada di `src/content.ts`.
- Gambar ada di `public/images/` (layar proyek 16:9). Proyek tanpa `screen` otomatis tampil sebagai kartu judul.
- Monitor di pembuka menampilkan 3 proyek pertama di daftar `projects`. Ubah urutannya untuk mengganti isinya.
- Foto pembuka: `public/images/gilang.webp` (latar transparan, pandangan ke kiri, ke arah monitor).
  Jika diganti, pakai foto yang juga menghadap ke kiri.
- CV ada di `public/cv.pdf`. Jika CV diperbarui, ganti file itu.
- Alamat situs untuk pratinjau saat dibagikan ada di `metadataBase` (`src/app/layout.tsx`).
  Isinya sekarang `https://zechtporto.vercel.app`. Ganti jika alamat Anda berbeda.
- Tautan live atau repo per proyek sengaja tidak dipasang. Yang tampil hanya profil GitHub.

## Memasukkan ke repo lama di branch baru

```bash
git checkout -b rombak-portofolio
git rm -rq .
# ekstrak isi ZIP ini ke folder repo
git add -A
git commit -m "Rombak portofolio: halaman monitor, Experience, dan Get in touch"
```

Jangan commit folder `assets-source/` (gambar asli belum disensor). Sudah masuk `.gitignore`.

## Deploy ke Vercel

Impor repo di Vercel, pilih branch tersebut, biarkan pengaturan bawaan Next.js. Tidak perlu environment variable.
