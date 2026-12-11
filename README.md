# DistriFlow di Vercel (PaaS)

Versi DistriFlow Lite untuk **Tugas 12 – PaaS**, Komputasi Awan & Terdistribusi, Kelompok Palembang IF-48-09, Telkom University.

Kode aplikasinya sama dengan versi EC2 (Tugas 11, repo `DistriFlow-lite`). Bedanya, di sini server tidak diurus sendiri:

- **Front-end** (HTML, CSS, JavaScript) di folder `public/` disajikan Vercel lewat CDN.
- **Back-end** (REST API Node.js + Express) dijalankan Vercel sebagai satu **Vercel Function** (`api/index.js`). Semua request `/api/*` diarahkan ke fungsi ini lewat `rewrites` di `vercel.json`.
- **Halaman baru khusus Tugas 12**: `public/anggota.html` (Profil Tim), berisi profil seluruh anggota kelompok. Bisa dibuka tanpa login dan juga dari menu **Profil Tim** di sidebar.

## Struktur folder

```
distriflow-vercel/
├── api/index.js            # Vercel Function: mengekspor aplikasi Express
├── backend/src/
│   ├── app.js              # aplikasi Express (route, middleware), diekspor tanpa app.listen()
│   ├── server.js           # hanya untuk laptop: API + folder public di http://localhost:3000
│   ├── data.js             # data JSON hardcoded (tanpa database)
│   ├── middleware/, routes/, services/, utils/
├── public/                 # front-end statis (output directory Vercel)
│   ├── index.html          # login
│   ├── anggota.html        # Profil Tim (Tugas 12)
│   └── ... halaman lain, css/, js/, fonts/
├── package.json            # dependensi: express
└── vercel.json             # framework: Other, output directory public, rewrite /api/*
```

## Deploy ke Vercel

1. Upload isi folder ini ke repositori GitHub baru, misalnya `DistriFlow-Vercel`.
2. Buka https://vercel.com/new, login dengan GitHub, pilih repositori tersebut, lalu **Import**.
3. Biarkan Framework Preset **Other**, Root Directory `./`, Build Command dan Output Directory kosong (sudah diatur di `vercel.json`).
4. Buka **Environment Variables**, tambahkan `JWT_SECRET` berisi teks acak panjang (centang Production dan Preview).
5. Klik **Deploy**. Setelah selesai, aplikasi bisa dibuka di `https://<nama-proyek>.vercel.app`.

## Menjalankan di laptop

```bash
npm install
npm start          # buka http://localhost:3000
```

## Akun uji

| Peran | Username | Password |
|---|---|---|
| Admin | admin | admin123 |
| Sales | sales1 | sales123 |
| Kasir | kasir1 | kasir123 |
| Petugas Gudang | gudang1 | gudang123 |

## Keterbatasan

Data disimpan di memori fungsi (tanpa database, sesuai ketentuan mata kuliah). Di Vercel, fungsi bisa dimulai ulang atau dijalankan di beberapa instance, sehingga data yang diubah (order baru, pembayaran) bisa kembali ke data awal. Login tetap aman karena token JWT memakai `JWT_SECRET` yang sama di semua instance.
