# Modern Dynamic Portfolio

Website portofolio pribadi modern yang dibangun dengan Next.js, Tailwind CSS, dan Framer Motion. Website ini bersifat dinamis dengan Admin Dashboard untuk mengelola konten tanpa mengubah kode.

## Fitur Utama
- **Modern UI/UX**: Desain bersih, minimalis, dan profesional dengan efek Glassmorphism.
- **Responsif**: Optimal di desktop, tablet, dan smartphone.
- **Admin Dashboard**: Kelola profil, proyek, dan konten lainnya melalui panel admin.
- **Dinamis**: Konten disimpan dalam file JSON dan dikelola via API.
- **SEO Friendly**: Struktur kode yang ramah mesin pencari.
- **Dark/Light Mode**: Mendukung preferensi tema pengguna.

## Teknologi
- **Frontend**: Next.js 14 (App Router), React, TypeScript.
- **Styling**: Tailwind CSS.
- **Animasi**: Framer Motion.
- **Icons**: Lucide React.

## Cara Menjalankan Secara Lokal

1. **Clone/Download Project**
2. **Install Dependensi**
   ```bash
   npm install
   ```
3. **Jalankan Development Server**
   ```bash
   npm run dev
   ```
4. **Buka di Browser**
   Akses `http://localhost:3000`

## Akses Admin Dashboard
- **URL**: `http://localhost:3000/admin`
- **Password Default**: `admin123`
*(Anda dapat mengubah password ini di file `src/app/admin/login/page.tsx`)*

## Cara Deploy ke Vercel

1. **Push ke GitHub**: Upload folder proyek ke repositori GitHub Anda.
2. **Koneksikan ke Vercel**:
   - Buka [Vercel](https://vercel.com).
   - Klik "Add New" -> "Project".
   - Pilih repositori GitHub tadi.
3. **Deploy**: Klik tombol "Deploy". Vercel akan secara otomatis mendeteksi konfigurasi Next.js.

> **Catatan Penting**: Karena website ini menggunakan file JSON lokal untuk menyimpan data, perubahan yang dilakukan di Dashboard Admin saat sudah di-deploy di Vercel (yang memiliki sistem file read-only pada serverless functions) tidak akan tersimpan secara permanen kecuali Anda menggunakan Database eksternal seperti **Supabase** atau **MongoDB**. Untuk penggunaan produksi yang benar-benar dinamis di cloud, disarankan menghubungkan API ke Database.

## Lisensi
MIT - Bebas digunakan dan dimodifikasi.
