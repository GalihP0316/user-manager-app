# User Manager App — Vue 3 + Tailwind + MockAPI

Project ini dibuat untuk memenuhi Tugas Praktikum Pertemuan 16 & 17.

## Yang sudah dikerjakan

1. **Setup project Vue 3 + Tailwind CSS + Vue Router** — lihat `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `src/router/index.js`.
2. **Integrasi MockAPI sebagai backend (CRUD lengkap)** — via axios:
   - **Create** — `src/views/AddUser.vue` (POST)
   - **Read** — `src/views/UserList.vue` (GET)
   - **Update** — `src/views/EditUser.vue` (PUT)
   - **Delete** — tombol Hapus di `src/views/UserList.vue` (DELETE), dengan konfirmasi sebelum menghapus
3. **Halaman List User** (`/`) — menampilkan data user dari API dalam bentuk card grid (avatar, nama, email, jabatan), lengkap dengan loading skeleton, error state, empty state, serta tombol Edit & Hapus di setiap card.
4. **Form Tambah User** (`/add`) — input nama, email, jabatan (opsional), avatar URL (opsional), validasi nama & email, submit ke MockAPI, notifikasi sukses/gagal, lalu redirect otomatis ke halaman list.
5. **Form Edit User** (`/edit/:id`) — memuat data user yang sudah ada, bisa diubah lalu disimpan (PUT) ke MockAPI.
6. **Navigasi global** — Navbar di `Layout.vue` dipakai di seluruh halaman (Home / Daftar User & Tambah User), termasuk hamburger menu responsif di mobile.
7. **Tampilan responsif & rapi** — grid card yang menyesuaikan lebar layar (1 kolom di HP, 2-3 kolom di tablet/desktop), warna & spacing konsisten menggunakan Tailwind.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## PENTING: Ganti URL MockAPI

Sebelum dijalankan, ganti URL placeholder di tiga file berikut dengan endpoint MockAPI milik Anda sendiri (resource "users"):

- `src/views/UserList.vue` → konstanta `API_URL`
- `src/views/AddUser.vue` → konstanta `API_URL`
- `src/views/EditUser.vue` → konstanta `API_URL`

Contoh: `https://<id-project-anda>.mockapi.io/api/users`

Pastikan resource `users` di MockAPI minimal memiliki field: `name`, `email`, `jobTitle` (opsional), `avatar` (opsional), agar sesuai dengan form yang dibuat.

## Struktur folder

```
src/
├── assets/main.css        # Tailwind directives
├── components/Layout.vue  # Navbar + wrapper halaman
├── router/index.js        # Routing (/, /add, /edit/:id)
├── views/UserList.vue     # Halaman daftar user (Read + Delete)
├── views/AddUser.vue      # Halaman tambah user (Create)
├── views/EditUser.vue     # Halaman edit user (Update)
├── App.vue
└── main.js
```
