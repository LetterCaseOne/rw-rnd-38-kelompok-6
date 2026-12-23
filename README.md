# BNCC Internal Event Feedback System

Website CRUD sederhana untuk mencatat dan mengelola feedback peserta acara BNCC.

## Anggota kelompok

- Jonathan — [Pembagian tugas]
- Keenan — [Pembagian tugas]
- Richie — [Pembagian tugas]

## Cara menjalankan

Pastikan Node.js sudah terpasang.

```bash
npm install
npm run dev
```

Buka http://localhost:3000 untuk form publik dan http://localhost:3000/admin.html untuk admin panel. Alternatif: `npm start`.

## Arsitektur

Frontend (HTML, CSS, Vanilla JS) ↔ Backend (Express.js) ↔ Storage (file JSON).

Data terdiri dari id (otomatis), name, eventName, rating (1–5), comment (opsional), dan status (open/resolved, default open).

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/feedback | Create |
| GET | /api/feedback | Read |
| PUT | /api/feedback/:id | Update status |
| DELETE | /api/feedback/:id | Delete |

## Screenshot

**Feedback Form**

Tambahkan screenshot form setelah menjalankan website secara lokal.

**Admin Panel**

Tambahkan screenshot admin setelah menjalankan website secara lokal.

Data awal merupakan contoh fiktif. Untuk demo lokal saja; admin tidak menggunakan login sesuai instruksi tugas.
