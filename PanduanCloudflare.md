# Panduan Lengkap Deployment Aplikasi ke Cloudflare Pages

Dokumen ini berisi panduan langkah demi langkah untuk mempublikasikan (deploy) website portofolio Anda dari repositori GitHub ke Cloudflare Pages. Proses ini akan membuat website Anda online dan dapat diakses oleh siapa saja.

---

### **Prasyarat**

Sebelum memulai, pastikan Anda sudah memiliki:
1.  **Akun Cloudflare:** Jika belum, daftar gratis di [cloudflare.com](https://cloudflare.com).
2.  **Akun GitHub:** Tempat Anda menyimpan kode proyek.
3.  **Proyek di Repositori GitHub:** Kode website Anda sudah harus di-push ke repositori GitHub.
4.  **Kredensial Supabase:** Anda harus sudah memiliki **Project URL** dan **anon public key** dari dasbor Supabase Anda. Kredensial yang Anda berikan:
    *   **URL:** `https://gzlljjuvvokulnhbnjvz.supabase.co`
    *   **Key:** `eyJhbG...uxQ` (Gunakan kunci yang valid dan aman, sebaiknya buat ulang jika sudah pernah dibagikan).

---

### **Langkah-langkah Deployment**

#### **Langkah 1: Login ke Dasbor Cloudflare**
Buka browser Anda dan login ke akun Cloudflare Anda.

#### **Langkah 2: Buat Aplikasi Pages Baru**
1.  Di halaman utama dasbor, cari dan klik menu **"Workers & Pages"** di sidebar kiri.
2.  Klik tombol **"Create application"**.
3.  Pilih tab **"Pages"**.
4.  Klik **"Connect to Git"**.



#### **Langkah 3: Hubungkan Repositori GitHub Anda**
1.  Cloudflare akan meminta otorisasi untuk mengakses akun GitHub Anda. Izinkan akses.
2.  Pilih repositori GitHub yang berisi kode portofolio Anda.
3.  Setelah memilih repositori, klik **"Begin setup"**.



#### **Langkah 4: Konfigurasi Build & Deployment**
Ini adalah bagian paling penting untuk memastikan Cloudflare men-deploy situs Anda dengan benar. **Ikuti pengaturan ini dengan saksama.**

1.  **Project name:** Beri nama proyek Anda (misalnya: `my-portfolio-website`).
2.  **Production branch:** Pilih branch utama tempat kode final Anda berada (biasanya `main` atau `master`).
3.  **Build settings:**
    *   **Framework preset:** Pilih **`None`**. Ini sangat penting karena aplikasi kita adalah static site yang tidak memerlukan proses build khusus.
    *   **Build command:** **Biarkan kosong**.
    *   **Build output directory:** **Biarkan kosong**.



#### **Langkah 5: Tambahkan Environment Variables (Kunci!)**
Ini adalah langkah krusial untuk menghubungkan website Anda ke database Supabase.

1.  Gulir ke bawah ke bagian **"Environment variables (advanced)"**.
2.  Klik **"Add variable"** sebanyak dua kali untuk menambahkan dua variabel berikut untuk **Production**.

    *   **Variabel Pertama (URL Supabase):**
        *   **Variable name:** `REACT_APP_SUPABASE_URL`
        *   **Value:** `https://gzlljjuvvokulnhbnjvz.supabase.co`

    *   **Variabel Kedua (Kunci Supabase):**
        *   **Variable name:** `REACT_APP_SUPABASE_ANON_KEY`
        *   **Value:** `[MASUKKAN KUNCI ANON PUBLIC ANDA DI SINI]`

    *   Pastikan nama variabel ditulis dengan **tepat** karena kode di `lib/supabaseClient.ts` akan mencarinya.



#### **Langkah 6: Simpan dan Deploy**
1.  Setelah semua konfigurasi di atas selesai, klik tombol **"Save and Deploy"**.
2.  Cloudflare akan mulai mengambil kode dari GitHub dan men-deploy-nya. Proses ini biasanya hanya memakan waktu sekitar satu menit.
3.  Setelah selesai, Anda akan melihat status **"Success"** dan Cloudflare akan memberikan URL unik untuk website Anda (misalnya: `nama-proyek-anda.pages.dev`).



---

### **Verifikasi dan Langkah Selanjutnya**

*   **Kunjungi URL Anda:** Buka URL `*.pages.dev` yang diberikan oleh Cloudflare untuk melihat website Anda live. Coba semua fungsionalitas, terutama yang berhubungan dengan data (melihat proyek, artikel, mengirim pesan kontak) untuk memastikan koneksi ke Supabase berhasil.
*   **Pembaruan Otomatis:** Sekarang, setiap kali Anda melakukan `git push` ke branch `main` di GitHub, Cloudflare akan secara otomatis men-deploy ulang versi terbaru dari website Anda. Anda bisa melihat riwayat deployment di dasbor Cloudflare Pages Anda.
*   **Domain Kustom (Opsional):** Jika Anda memiliki domain sendiri (misalnya `ariwijaya.com`), Anda bisa mengaturnya dengan mudah melalui tab **"Custom domains"** di pengaturan proyek Pages Anda.

**Selamat! Website portofolio Anda sekarang sudah berhasil dipublikasikan dan terhubung dengan backend Supabase.**
