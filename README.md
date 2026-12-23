# BNCC Internal Event Feedback System

Website CRUD sederhana untuk mencatat dan mengelola feedback peserta acara BNCC.

## Anggota kelompok

- Jonathan — Backend
- Keenan — Backend
- Richie — Frontend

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

<img width="959" height="413" alt="image" src="https://github.com/user-attachments/assets/a6d7cf5b-748a-40ae-a61d-988aa4079ffb" />

**Admin Panel**

<img width="959" height="413" alt="image" src="https://github.com/user-attachments/assets/84ba493e-856b-4e08-b43a-9e4494199463" />
