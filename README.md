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

Gunakan **SQL Editor** lagi untuk memasukkan data awal dari aplikasi Anda ke dalam database. Jalankan skrip-skrip di bawah ini satu per satu.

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
  ('Aplikasi PWA Booking Service', 'Mobile', 'Aplikasi mobile PWA untuk memesan jadwal layanan.', 'Dibangun sebagai Progressive Web App (PWA) menggunakan React, aplikasi ini dapat di-install di perangkat mobile dan bekerja secara offline. Memungkinkan pengguna untuk melihat jadwal, memesan layanan, dan menerima notifikasi. Terintegrasi dengan Supabase untuk backend dan otentikasi.', '{"React", "TypeScript", "PWA", "Supabase"}', 'https://picsum.photos/seed/project2/600/400', '#', NULL),
  ('Company Profile Website', 'Web', 'Website profil perusahaan yang modern dan responsif.', 'Website ini menggunakan React dan Tailwind CSS untuk menciptakan pengalaman pengguna yang cepat dan menarik secara visual. Fitur termasuk animasi saat scroll, formulir kontak fungsional, dan desain yang sepenuhnya responsif. Di-deploy di Vercel untuk performa optimal.', '{"React", "TypeScript", "Tailwind CSS", "Vercel"}', 'https://picsum.photos/seed/project3/600/400', NULL, '#');
```

#### Data `articles`:
-- Jalankan setiap perintah INSERT di bawah ini satu per satu.

-- Artikel 1
```sql
INSERT INTO articles (title, excerpt, content, image_url, category, "date")
VALUES
(
    'Membangun Aplikasi Web Modern dengan React dan Supabase',
    'Panduan langkah demi langkah untuk mengintegrasikan Supabase sebagai backend pada aplikasi React Anda, mulai dari setup hingga CRUD.',
    $$
# Panduan: Mengintegrasikan React dengan Supabase

## Pendahuluan
Supabase adalah alternatif open-source untuk Firebase yang menyediakan database PostgreSQL, otentikasi, penyimpanan file, dan API instan. Menggabungkannya dengan React memungkinkan kita membangun aplikasi web full-stack dengan cepat.

## Langkah 1: Setup Klien Supabase di Proyek React
Pertama, instal library Supabase:
`npm install @supabase/supabase-js`

Kemudian, buat file `lib/supabaseClient.ts` untuk menginisialisasi klien. File ini akan membaca URL dan Kunci API dari environment variables, yang membuatnya aman.
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

## Langkah 2: Mengambil Data (Read)
Di dalam komponen React Anda, gunakan hook `useEffect` untuk mengambil data saat komponen pertama kali dimuat.
```jsx
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';

function MyComponent() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase.from('nama_tabel').select('*');
      if (data) {
        setData(data);
      }
    }
    fetchData();
  }, []);

  return (
    // Render your data here
  );
}
```

## Langkah 3: Menambah Data (Create)
Untuk menambahkan data baru, buat fungsi yang memanggil metode `.insert()` dari Supabase.
```jsx
async function addData(newData) {
  const { error } = await supabase.from('nama_tabel').insert([newData]);
  if (error) {
    console.error('Error adding data:', error);
  } else {
    // Refresh data atau update state
  }
}
```
Anda bisa memanggil fungsi ini dari sebuah form `onSubmit`.

## Kesimpulan
Dengan beberapa baris kode, Anda sudah bisa melakukan operasi database dasar dari aplikasi React Anda. Supabase menyederhanakan banyak pekerjaan backend, memungkinkan Anda untuk fokus pada pengembangan antarmuka pengguna yang hebat.
    $$,
    'https://picsum.photos/seed/article1/600/400',
    'React',
    '15 Juli 2024'
);
```

-- Artikel 2
```sql
INSERT INTO articles (title, excerpt, content, image_url, category, "date")
VALUES
(
    'Tips & Trik Mengajar Coding di SMK',
    'Bagaimana membuat pelajaran koding menjadi menyenangkan dan mudah dipahami oleh siswa tingkat menengah...',
    $$
# Tips & Trik Efektif Mengajar Coding di SMK

## Pendahuluan
Menjadi guru coding di tingkat SMK memiliki tantangan tersendiri. Kita perlu menyeimbangkan antara teori yang solid dengan praktik yang menarik dan relevan dengan industri. Berikut beberapa tips yang saya temukan sangat efektif.

## 1. Mulai dengan "Mengapa", Bukan "Bagaimana"
Sebelum mengajarkan sintaksis sebuah loop, jelaskan masalah nyata yang bisa dipecahkan dengan loop tersebut. Misalnya, "Bagaimana kita menampilkan daftar 100 teman di media sosial tanpa menulis kode 100 kali?" Ini memberikan konteks dan motivasi.

## 2. Proyek Mini di Setiap Sesi
Daripada satu proyek besar di akhir semester, berikan proyek mini yang bisa diselesaikan dalam satu atau dua sesi. Contoh: membuat kalkulator sederhana, halaman login statis, atau game tebak angka. Kemenangan-kemenangan kecil ini membangun kepercayaan diri siswa.

## 3. Gunakan Analogi yang Relevan
Jelaskan konsep-konsep abstrak dengan analogi yang dipahami siswa. Variabel adalah 'kotak' untuk menyimpan sesuatu. Fungsi adalah 'resep' yang bisa dipanggil berulang kali. API adalah 'pelayan' di restoran yang mengambil pesanan (request) dan mengantarkan makanan (response).

## 4. Debugging Bersama adalah Momen Belajar
Ketika seorang siswa menemukan bug, jangan langsung berikan solusinya. Ajak seluruh kelas untuk menjadi 'detektif' dan mencari tahu penyebabnya bersama-sama. Ini mengajarkan keterampilan problem-solving yang sangat berharga.

## 5. Hubungkan dengan Dunia Industri
Undang alumni yang sudah bekerja sebagai developer, tunjukkan contoh-contoh website atau aplikasi populer dan bedah teknologinya, atau berikan tugas yang mensimulasikan permintaan dari klien nyata. Ini membuat mereka merasa apa yang dipelajari benar-benar berguna.

## Kesimpulan
Mengajar coding bukan hanya tentang mentransfer pengetahuan teknis, tetapi juga tentang menyalakan percikan rasa ingin tahu dan semangat untuk memecahkan masalah. Dengan pendekatan yang tepat, kita bisa mencetak generasi developer yang siap berkarya.
    $$,
    'https://picsum.photos/seed/article2/600/400',
    'Pendidikan',
    '10 Juli 2024'
);
```

-- Artikel 3
```sql
INSERT INTO articles (title, excerpt, content, image_url, category, "date")
VALUES
(
    'Pengenalan State Management di React',
    'Memahami konsep dasar state management di React menggunakan Hooks seperti useState dan useContext...',
    $$
# Pengenalan State Management di React: Konsep Dasar

## Apa itu State?
Dalam React, "state" adalah objek JavaScript biasa yang merepresentasikan data yang dapat berubah seiring waktu dalam sebuah komponen. Ketika state sebuah komponen berubah, React akan secara otomatis me-render ulang komponen tersebut untuk menampilkan data yang baru. State adalah jantung dari interaktivitas dalam aplikasi React.

## Mengapa State Management Penting?
Bayangkan sebuah aplikasi e-commerce. Data seperti item di keranjang belanja, status login pengguna, atau filter produk yang aktif adalah state. Mengelola data ini secara efisien menjadi sangat penting seiring dengan bertambahnya kompleksitas aplikasi. Tanpa strategi state management yang baik, aplikasi akan sulit dipelihara dan rentan terhadap bug.

## useState: Hook Paling Dasar
Untuk komponen fungsional, React menyediakan hook bernama `useState`. Ini adalah cara paling sederhana untuk menambahkan state ke dalam komponen.

Contoh penggunaan:
```javascript
import React, { useState } from 'react';

function Counter() {
  // Deklarasi state baru yang kita sebut "count"
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Anda menekan sebanyak {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Klik saya
      </button>
    </div>
  );
}
```
Dalam contoh di atas, `useState(0)` menginisialisasi state `count` dengan nilai 0. `setCount` adalah fungsi yang kita gunakan untuk memperbarui nilai `count`.

## useContext: Berbagi State Tanpa "Prop Drilling"
Ketika Anda perlu membagikan state ke banyak komponen yang berada di level yang berbeda dalam pohon komponen, meneruskan props secara manual (prop drilling) bisa menjadi merepotkan. `useContext` hadir sebagai solusi. Hook ini memungkinkan Anda untuk 'berlangganan' ke sebuah 'context' React, memungkinkan komponen untuk mengakses data global tanpa perlu menerimanya melalui props.

## Kapan Menggunakan State Management yang Lebih Kompleks?
Untuk aplikasi yang sangat besar, menggunakan `useState` dan `useContext` saja mungkin tidak cukup. Di sinilah library state management pihak ketiga seperti Redux, Zustand, atau MobX berperan. Library-library ini menyediakan pola dan alat yang lebih terstruktur untuk mengelola state global yang kompleks.

## Kesimpulan
Memahami state adalah langkah fundamental dalam menguasai React. Mulailah dengan `useState` untuk state lokal komponen, dan gunakan `useContext` saat Anda perlu berbagi state. Seiring bertambahnya pengalaman, Anda akan dapat menentukan kapan saat yang tepat untuk mengadopsi solusi state management yang lebih canggih.
    $$,
    'https://picsum.photos/seed/article3/600/400',
    'React',
    '5 Juli 2024'
);
```

#### Data `music_works`:
```sql
INSERT INTO music_works (title, artist, type, embed_url)
VALUES
  ('Guitar Solo Improvisation', 'Mr. Ari Wijaya', 'youtube', 'https://www.youtube.com/embed/dQw4w9WgXcQ'),
  ('Acoustic Melody', 'Mr. Ari Wijaya', 'soundcloud', 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/336292271&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true');
```

#### Data `timeline_events`:
```sql
INSERT INTO timeline_events ("year", title, description)
VALUES
  ('2015', 'Lulus Kuliah', 'Meraih gelar Sarjana Komputer dengan fokus pada rekayasa perangkat lunak.'),
  ('2016', 'Proyek Besar Pertama', 'Mengembangkan sistem informasi manajemen untuk perusahaan manufaktur lokal.'),
  ('2018', 'Mulai Mengajar di SMK', 'Memulai karir sebagai guru Rekayasa Perangkat Lunak (RPL) di SMK.'),
  ('2020', 'Rilis Single Musik Pertama', 'Merilis lagu instrumental gitar pertama di platform digital.'),
  ('2022', 'Memulai Freelance', 'Secara resmi menawarkan jasa pembuatan aplikasi desktop dan mobile.');
```

#### Data `ebooks`:
```sql
INSERT INTO ebooks (title, description, cover_image_url, pdf_url)
VALUES
  ('Dasar-Dasar Pemrograman React', 'Buku panduan lengkap untuk memulai pengembangan aplikasi web dengan React bagi pemula.', 'https://picsum.photos/seed/ebook1/400/600', 'https://www.tutorialspoint.com/reactjs/reactjs_tutorial.pdf'),
  ('React Hooks untuk Profesional', 'Pelajari konsep mendalam dan pola penggunaan React Hooks untuk membangun aplikasi yang efisien.', 'https://picsum.photos/seed/ebook2/400/600', 'https://www.unf.edu/~wkloster/2220/ppts/c1.pdf'),
  ('Panduan Praktis C# .NET', 'Materi ajar esensial untuk membangun aplikasi desktop yang tangguh dengan C# dan .NET Framework.', 'https://picsum.photos/seed/ebook3/400/600', 'https://www.unf.edu/~wkloster/2220/ppts/c1.pdf');
```

#### Data `learning_videos`:
```sql
INSERT INTO learning_videos (title, description, embed_url, thumbnail_url)
VALUES
  ('Video 1: Setup Lingkungan React', 'Panduan langkah demi langkah untuk menginstal dan mengkonfigurasi proyek React dengan Vite.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://picsum.photos/seed/video1/600/400'),
  ('Video 2: Komponen Dasar di React', 'Mengenal JSX, props, dan state untuk membangun komponen UI yang dinamis.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://picsum.photos/seed/video2/600/400'),
  ('Video 3: State Management dengan Context API', 'Tutorial sederhana mengenai cara mengelola state aplikasi React menggunakan Context API.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://picsum.photos/seed/video3/600/400');
```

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