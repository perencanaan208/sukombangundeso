# SUKO mBANGUN DESO — aplikasi web (Vercel)

Aplikasi ini sekarang tampil **langsung dari Vercel** (bukan lagi iframe). Google Apps Script hanya menjadi
penyimpan data dan penghubung ke Google Sheet / Google Drive.

```
suko-mbangun-deso/
├── index.html            ← seluruh aplikasi (alamat Apps Script ada di konstanta GAS_URL)
├── vercel.json           ← header keamanan + pengaturan manifest & service worker
├── manifest.webmanifest  ← data aplikasi agar bisa dipasang di HP (PWA)
├── sw.js                 ← service worker (aplikasi bisa dipasang, halaman tersimpan untuk cadangan offline)
├── icon-192.png, icon-512.png, maskable-192.png, maskable-512.png   ← ikon aplikasi
└── apple-touch-icon.png, favicon-32.png, favicon-48.png            ← ikon iPhone & tab browser
```

## Cara memperbarui
1. Ubah Code.gs di Apps Script, lalu **Deploy → Kelola deployment → Edit → Versi baru** (akses: Siapa saja).
2. Ganti `index.html` di repo ini dengan versi terbaru, commit ke `main`. Vercel otomatis deploy.
3. Buka aplikasi lalu tekan Ctrl+F5 (di HP: tutup aplikasi lalu buka lagi).

## Memasang di HP
- **Android (Chrome):** buka aplikasi, ketuk tombol **Pasang aplikasi di HP** di menu, atau menu ⋮ → *Instal aplikasi*.
- **iPhone (Safari):** ketuk tombol Bagikan → *Tambahkan ke Layar Utama*.

Bila alamat Web App Apps Script berubah, ubah nilai `GAS_URL` di `index.html` (satu tempat saja).
