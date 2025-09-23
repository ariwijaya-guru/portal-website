# Panduan Deployment dan Backend untuk Website Portofolio

Dokumen ini adalah panduan lengkap untuk mem-publish (deploy) website portofolio Anda dari GitHub ke Cloudflare, serta panduan untuk memilih dan mengintegrasikan backend database menggunakan Supabase.

---

## Daftar Isi
1.  [Deployment: GitHub ke Cloudflare Pages](#1-deployment-github-ke-cloudflare-pages)
2.  [Backend Setup: Supabase](#2-backend-setup-supabase)
    *   [Langkah 2.1: Membuat Proyek Supabase](#langkah-21-membuat-proyek-supabase)
    *   [Langkah 2.2: Mendesain Skema Database](#langkah-22-mendesain-skema-database-sql)
    *   [Langkah 2.3: Mengisi Data Awal (Seeding)](#langkah-23-mengisi-data-awal-seeding)
3.  [Integrasi Kode](#3-integrasi-kode)
    *   [Langkah 3.1: Menambahkan Library Supabase](#langkah-31-menambahkan-library-supabase)
    *   [Langkah 3.2: Membuat Supabase Client](#langkah-32-membuat-supabase-client)
    *   [Langkah 3.3: Menyiapkan Autentikasi Admin](#langkah-33-menyiapkan-autentikasi-admin)

---

## 1. Deployment: GitHub ke Cloudflare Pages

Aplikasi ini sangat bisa di-publish dari GitHub ke Cloudflare Pages. Cloudflare Pages adalah platform yang ideal untuk hosting aplikasi web modern seperti ini.

**Langkah-langkah Deployment:**

1.  **Login ke Akun Cloudflare Anda.**
    *   Jika belum punya, Anda bisa mendaftar gratis.
2.  **Navigasi ke Pages.**
    *   Di sidebar, pilih `Workers & Pages`, lalu klik **"Create application"**.
3.  **Hubungkan ke Git.**
    *   Pilih tab **"Pages"** dan klik **"Connect to Git"**.
    *   Hubungkan akun GitHub Anda dan pilih repositori website portofolio ini.
4.  **Konfigurasi Build & Deployment.**
    *   **Production branch:** Pilih branch utama Anda (misalnya: `main` atau `master`).
    *   **Framework preset:** Pilih **"None"**. Aplikasi ini adalah static site yang tidak memerlukan proses build khusus di sisi Cloudflare.
    *   **Build command:** Biarkan kosong.
    *   **Build output directory:** Biarkan kosong (`/`).
    *   **Root directory:** Biarkan `/`.
5.  **Tambahkan Environment Variables.**
    *   Ini adalah langkah **paling penting** untuk menghubungkan aplikasi Anda ke database.
    *   Buka **Settings > Environment variables**.
    *   Tambahkan variabel berikut untuk Production (dan Preview jika perlu):
        *   `REACT_APP_SUPABASE_URL`: Isi dengan **Project URL** dari backend Supabase Anda (lihat panduan di bawah).
        *   `REACT_APP_SUPABASE_ANON_KEY`: Isi dengan `anon` **public key** dari Supabase Anda.
6.  **Simpan dan Deploy.**
    *   Klik **"Save and Deploy"**. Cloudflare akan secara otomatis men-deploy website Anda.
    *   Setiap kali Anda melakukan `git push` ke branch utama, Cloudflare akan otomatis men-deploy versi terbaru.

---

## 2. Backend Setup: Supabase

### Langkah 2.1: Membuat Proyek Supabase

1.  **Login ke Akun Supabase Anda** di [app.supabase.com](https://app.supabase.com/).
2.  Klik **"New Project"**.
3.  Isi **Project Name** (misalnya: `portfolio-website`).
4.  Buat **Database Password** yang kuat dan aman. Simpan password ini di tempat yang aman.
5.  Pilih **Region** yang terdekat dengan target audiens Anda.
6.  Klik **"Create new project"**.

Setelah proyek dibuat, navigasi ke **Project Settings** (ikon roda gigi di sidebar kiri):
1.  Pilih **API**.
2.  Salin **Project URL** dan `anon` **public key**. Ini yang akan Anda masukkan ke environment variables di Cloudflare pada langkah deployment.

### Langkah 2.2: Mendesain Skema Database (SQL)

Gunakan **SQL Editor** di dashboard Supabase untuk menjalankan query SQL berikut dan membuat tabel-tabel yang dibutuhkan.

#### Tabel: `site_config` (Hanya 1 baris untuk seluruh konfigurasi)
```sql
CREATE TABLE site_config (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  logo_url TEXT,
  email TEXT,
  whatsapp TEXT,
  instagram TEXT,
  facebook TEXT,
  youtube TEXT,
  threads TEXT,
  x TEXT,
  tiktok TEXT,
  telegram TEXT,
  linkedin TEXT,
  github TEXT,
  google_maps_embed_url TEXT
);
```

#### Tabel: `projects`
```sql
CREATE TABLE projects (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Desktop', 'Mobile', 'Web')),
  description TEXT,
  long_description TEXT,
  tech_stack TEXT[],
  image_url TEXT,
  github_url TEXT,
  live_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `articles`
```sql
CREATE TABLE articles (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,
  image_url TEXT,
  category TEXT,
  "date" TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `music_works` (Galeri Video)
```sql
CREATE TABLE music_works (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  artist TEXT,
  embed_url TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('soundcloud', 'youtube')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `timeline_events`
```sql
CREATE TABLE timeline_events (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  "year" TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `ebooks`
```sql
CREATE TABLE ebooks (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT,
  cover_image_url TEXT,
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `learning_videos`
```sql
CREATE TABLE learning_videos (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT,
  embed_url TEXT,
  thumbnail_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Tabel: `messages` (Untuk Kontak Masuk)
```sql
CREATE TABLE messages (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT,
  "date" TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Langkah 2.3: Mengisi Data Awal (Seeding)

Gunakan **SQL Editor** lagi untuk memasukkan data awal dari `constants.ts` ke dalam database Anda.

#### Data `site_config`:
```sql
INSERT INTO site_config (id, logo_url, email, whatsapp, linkedin, github, youtube, instagram, facebook, threads, x, tiktok, telegram, google_maps_embed_url)
VALUES (
  1,
  'https://res.cloudinary.com/dtehdl404/image/upload/v1755600955/smekdors_fire_20250819_175433_0000_jawwkt.png',
  'ariwijaya56@guru.smk.belajar.id',
  'https://wa.me/6282134894442',
  '#', '#', '#', '#', '#', '#', '#', '#', '#',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.1944201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f424c4abe321%3A0x2964b73b52d9a51!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1689324838421!5m2!1sid!2sid'
) ON CONFLICT (id) DO UPDATE SET
  logo_url = EXCLUDED.logo_url,
  email = EXCLUDED.email,
  whatsapp = EXCLUDED.whatsapp,
  google_maps_embed_url = EXCLUDED.google_maps_embed_url;
```

#### Data `projects`:
```sql
INSERT INTO projects (title, category, description, long_description, tech_stack, image_url, github_url, live_url)
VALUES 
  ('Sistem Kasir Desktop', 'Desktop', 'Aplikasi Point-of-Sale (POS) desktop yang tangguh untuk bisnis retail.', 'Sistem Kasir Desktop ini dibangun menggunakan .NET (C#) dan WPF untuk antarmuka pengguna yang modern. Fitur termasuk manajemen inventaris, pelacakan penjualan, laporan harian, dan manajemen pelanggan. Dirancang untuk kecepatan dan keandalan di lingkungan offline.', '{"C#", ".NET", "WPF", "SQLite"}', 'https://picsum.photos/seed/project1/600/400', '#', '#'),
  ('Aplikasi Booking Service', 'Mobile', 'Aplikasi mobile lintas platform untuk memesan jadwal layanan.', 'Dibangun dengan Flutter dan Dart, aplikasi ini memungkinkan pengguna untuk melihat jadwal yang tersedia, memesan layanan, menerima notifikasi pengingat, dan melakukan pembayaran. Terintegrasi dengan Firebase untuk backend dan otentikasi.', '{"Flutter", "Dart", "Firebase", "Google Maps API"}', 'https://picsum.photos/seed/project2/600/400', '#', NULL),
  ('Company Profile Website', 'Web', 'Website profil perusahaan yang modern dan responsif.', 'Website ini menggunakan React dan Tailwind CSS untuk menciptakan pengalaman pengguna yang cepat dan menarik secara visual. Fitur termasuk animasi saat scroll, formulir kontak fungsional, dan desain yang sepenuhnya responsif. Di-deploy di Vercel untuk performa optimal.', '{"React", "TypeScript", "Tailwind CSS", "Vercel"}', 'https://picsum.photos/seed/project3/600/400', NULL, '#');
```
*Lakukan hal yang sama untuk tabel `articles`, `music_works`, `timeline_events`, `ebooks`, dan `learning_videos` berdasarkan data di `constants.ts` Anda.*

---

## 3. Integrasi Kode

Setelah database siap, saatnya menghubungkan aplikasi React Anda. Kode telah diperbarui untuk mencerminkan perubahan ini.

### Langkah 3.1: Menambahkan Library Supabase
Library Supabase JS telah ditambahkan ke file `index.html` Anda melalui `importmap` agar dapat digunakan di seluruh aplikasi.

### Langkah 3.2: Membuat Supabase Client
File baru `lib/supabaseClient.ts` telah dibuat. File ini membaca environment variables (`REACT_APP_SUPABASE_URL` dan `REACT_APP_SUPABASE_ANON_KEY`) yang Anda setel di Cloudflare untuk menginisialisasi koneksi yang aman ke Supabase.

### Langkah 3.3: Menyiapkan Autentikasi Admin
Ganti sistem login statis dengan Supabase Auth yang lebih aman.

1.  **Aktifkan Autentikasi Email:**
    *   Di dashboard Supabase, pergi ke **Authentication** -> **Providers**.
    *   Aktifkan provider **Email**.
    *   **PENTING:** Nonaktifkan **"Confirm email"** di **Authentication** -> **Settings** agar Anda bisa login langsung tanpa verifikasi email.

2.  **Tambahkan User Admin:**
    *   Pergi ke **Authentication** -> **Users**.
    *   Klik **"Create User"** dan masukkan email serta password untuk admin. Gunakan kredensial ini untuk login ke dashboard admin di website Anda.

Aplikasi sekarang sepenuhnya terintegrasi. `App.tsx` akan mengambil data dari Supabase saat dimuat, dan halaman admin akan melakukan operasi CRUD langsung ke database.

Selamat! Website Anda sekarang siap di-deploy ke Cloudflare Pages dengan backend Supabase yang powerful.
