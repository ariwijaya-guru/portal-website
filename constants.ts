import type { Project, MusicWork, Article, TimelineEvent, Skill, SiteConfig, Ebook, LearningVideo } from './types';
import React from 'react';

// Icons can be replaced with actual SVG components if needed. For now, simple placeholders.
// Fix: Use React.createElement instead of JSX for compatibility with .ts files.
const CodeIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" }));
// Fix: Use React.createElement instead of JSX for compatibility with .ts files.
const ServerIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" }));
// Fix: Use React.createElement instead of JSX for compatibility with .ts files.
const ToolIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }), React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }));
// Fix: Use React.createElement instead of JSX for compatibility with .ts files.
const MusicIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3" }));


export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Sistem Kasir Desktop',
    category: 'Desktop',
    description: 'Aplikasi Point-of-Sale (POS) desktop yang tangguh untuk bisnis retail.',
    longDescription: 'Sistem Kasir Desktop ini dibangun menggunakan .NET (C#) dan WPF untuk antarmuka pengguna yang modern. Fitur termasuk manajemen inventaris, pelacakan penjualan, laporan harian, dan manajemen pelanggan. Dirancang untuk kecepatan dan keandalan di lingkungan offline.',
    techStack: ['C#', '.NET', 'WPF', 'SQLite'],
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 2,
    title: 'Aplikasi Booking Service',
    category: 'Mobile',
    description: 'Aplikasi mobile lintas platform untuk memesan jadwal layanan.',
    longDescription: 'Dibangun dengan Flutter dan Dart, aplikasi ini memungkinkan pengguna untuk melihat jadwal yang tersedia, memesan layanan, menerima notifikasi pengingat, dan melakukan pembayaran. Terintegrasi dengan Firebase untuk backend dan otentikasi.',
    techStack: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'],
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Company Profile Website',
    category: 'Web',
    description: 'Website profil perusahaan yang modern dan responsif.',
    longDescription: 'Website ini menggunakan React dan Tailwind CSS untuk menciptakan pengalaman pengguna yang cepat dan menarik secara visual. Fitur termasuk animasi saat scroll, formulir kontak fungsional, dan desain yang sepenuhnya responsif. Di-deploy di Vercel untuk performa optimal.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    liveUrl: '#',
  },
];

export const MUSIC_WORKS: MusicWork[] = [
    {
        id: 1,
        title: "Guitar Solo Improvisation",
        artist: "Mr. Ari Wijaya",
        type: "youtube",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 2,
        title: "Acoustic Melody",
        artist: "Mr. Ari Wijaya",
        type: "soundcloud",
        embedUrl: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/336292271&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
    }
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    title: 'Tutorial Membuat Aplikasi Flutter untuk Pemula',
    excerpt: 'Langkah demi langkah membangun aplikasi mobile pertama Anda menggunakan Flutter dan Dart. Cocok untuk siswa SMK...',
    content: `
# Tutorial Lengkap: Membangun Aplikasi Flutter Pertama Anda

## Pendahuluan
Flutter adalah UI toolkit dari Google untuk membangun aplikasi yang indah dan dikompilasi secara native untuk mobile, web, dan desktop dari satu basis kode. Dalam tutorial ini, kita akan membahas langkah-langkah dasar untuk memulai pengembangan dengan Flutter, yang sangat relevan bagi siswa SMK jurusan RPL.

## Langkah 1: Instalasi dan Setup Lingkungan
Sebelum memulai, pastikan Anda telah menginstal Flutter SDK dan semua dependensinya, termasuk Android Studio atau Visual Studio Code dengan plugin Flutter dan Dart. Anda dapat mengikuti panduan resmi yang sangat jelas di situs Flutter. Proses ini akan memandu Anda melalui instalasi SDK, setup PATH, dan menjalankan \`flutter doctor\` untuk memastikan semuanya terkonfigurasi dengan benar.

## Langkah 2: Membuat Proyek Baru
Setelah instalasi selesai, buka terminal atau command prompt Anda dan jalankan perintah berikut untuk membuat proyek baru:
\`\`\`bash
flutter create aplikasi_pertama_saya
cd aplikasi_pertama_saya
\`\`\`
Perintah ini akan membuat sebuah direktori baru dengan struktur proyek Flutter yang standar.

## Langkah 3: Menjalankan Aplikasi
Hubungkan perangkat fisik atau jalankan emulator/simulator Android atau iOS. Setelah perangkat siap, jalankan perintah:
\`\`\`bash
flutter run
\`\`\`
Anda akan melihat aplikasi demo penghitung (counter) default berjalan di perangkat Anda. Ini adalah titik awal yang bagus untuk mulai bereksperimen.

## Langkah 4: Memahami Struktur Kode
Buka file \`lib/main.dart\`. Di sinilah kode utama aplikasi Anda berada. Perhatikan bagaimana aplikasi tersusun dari \`Widget\`. Di Flutter, hampir semuanya adalah Widget, mulai dari layout, tombol, hingga teks.

## Kesimpulan
Ini adalah awal dari perjalanan Anda dengan Flutter. Jangan ragu untuk mengubah kode di \`main.dart\` untuk melihat efeknya secara langsung. Teruslah bereksperimen dengan berbagai widget seperti \`Container\`, \`Row\`, \`Column\`, dan \`Text\`. Selamat mencoba dan terus berkarya!
    `,
    imageUrl: 'https://picsum.photos/seed/article1/600/400',
    category: 'Flutter',
    date: '15 Juli 2024'
  },
  {
    id: 2,
    title: 'Tips & Trik Mengajar Coding di SMK',
    excerpt: 'Bagaimana membuat pelajaran koding menjadi menyenangkan dan mudah dipahami oleh siswa tingkat menengah...',
    content: `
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
    `,
    imageUrl: 'https://picsum.photos/seed/article2/600/400',
    category: 'Pendidikan',
    date: '10 Juli 2024'
  },
  {
    id: 3,
    title: 'Pengenalan State Management di React',
    excerpt: 'Memahami konsep dasar state management di React menggunakan Hooks seperti useState dan useContext...',
    content: `
# Pengenalan State Management di React: Konsep Dasar

## Apa itu State?
Dalam React, "state" adalah objek JavaScript biasa yang merepresentasikan data yang dapat berubah seiring waktu dalam sebuah komponen. Ketika state sebuah komponen berubah, React akan secara otomatis me-render ulang komponen tersebut untuk menampilkan data yang baru. State adalah jantung dari interaktivitas dalam aplikasi React.

## Mengapa State Management Penting?
Bayangkan sebuah aplikasi e-commerce. Data seperti item di keranjang belanja, status login pengguna, atau filter produk yang aktif adalah state. Mengelola data ini secara efisien menjadi sangat penting seiring dengan bertambahnya kompleksitas aplikasi. Tanpa strategi state management yang baik, aplikasi akan sulit dipelihara dan rentan terhadap bug.

## useState: Hook Paling Dasar
Untuk komponen fungsional, React menyediakan hook bernama \`useState\`. Ini adalah cara paling sederhana untuk menambahkan state ke dalam komponen.

Contoh penggunaan:
\`\`\`javascript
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
\`\`\`
Dalam contoh di atas, \`useState(0)\` menginisialisasi state \`count\` dengan nilai 0. \`setCount\` adalah fungsi yang kita gunakan untuk memperbarui nilai \`count\`.

## useContext: Berbagi State Tanpa "Prop Drilling"
Ketika Anda perlu membagikan state ke banyak komponen yang berada di level yang berbeda dalam pohon komponen, meneruskan props secara manual (prop drilling) bisa menjadi merepotkan. \`useContext\` hadir sebagai solusi. Hook ini memungkinkan Anda untuk 'berlangganan' ke sebuah 'context' React, memungkinkan komponen untuk mengakses data global tanpa perlu menerimanya melalui props.

## Kapan Menggunakan State Management yang Lebih Kompleks?
Untuk aplikasi yang sangat besar, menggunakan \`useState\` dan \`useContext\` saja mungkin tidak cukup. Di sinilah library state management pihak ketiga seperti Redux, Zustand, atau MobX berperan. Library-library ini menyediakan pola dan alat yang lebih terstruktur untuk mengelola state global yang kompleks.

## Kesimpulan
Memahami state adalah langkah fundamental dalam menguasai React. Mulailah dengan \`useState\` untuk state lokal komponen, dan gunakan \`useContext\` saat Anda perlu berbagi state. Seiring bertambahnya pengalaman, Anda akan dapat menentukan kapan saat yang tepat untuk mengadopsi solusi state management yang lebih canggih.
    `,
    imageUrl: 'https://picsum.photos/seed/article3/600/400',
    category: 'React',
    date: '5 Juli 2024'
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 1, year: '2015', title: 'Lulus Kuliah', description: 'Meraih gelar Sarjana Komputer dengan fokus pada rekayasa perangkat lunak.' },
  { id: 2, year: '2016', title: 'Proyek Besar Pertama', description: 'Mengembangkan sistem informasi manajemen untuk perusahaan manufaktur lokal.' },
  { id: 3, year: '2018', title: 'Mulai Mengajar di SMK', description: 'Memulai karir sebagai guru Rekayasa Perangkat Lunak (RPL) di SMK.' },
  { id: 4, year: '2020', title: 'Rilis Single Musik Pertama', description: 'Merilis lagu instrumental gitar pertama di platform digital.' },
  { id: 5, year: '2022', title: 'Memulai Freelance', description: 'Secara resmi menawarkan jasa pembuatan aplikasi desktop dan mobile.' },
];

export const SKILLS = {
  programming: [
    // Fix: Use React.createElement instead of JSX for compatibility with .ts files.
    { name: 'JavaScript', icon: React.createElement(CodeIcon) },
    { name: 'TypeScript', icon: React.createElement(CodeIcon) },
    { name: 'Python', icon: React.createElement(CodeIcon) },
    { name: 'Dart', icon: React.createElement(CodeIcon) },
    { name: 'C#', icon: React.createElement(CodeIcon) },
  ],
  frameworks: [
    // Fix: Use React.createElement instead of JSX for compatibility with .ts files.
    { name: 'React', icon: React.createElement(ServerIcon) },
    { name: 'Node.js', icon: React.createElement(ServerIcon) },
    { name: 'Flutter', icon: React.createElement(ServerIcon) },
    { name: '.NET', icon: React.createElement(ServerIcon) },
    { name: 'Tailwind CSS', icon: React.createElement(ServerIcon) },
  ],
  tools: [
    // Fix: Use React.createElement instead of JSX for compatibility with .ts files.
    { name: 'Git & GitHub', icon: React.createElement(ToolIcon) },
    { name: 'Docker', icon: React.createElement(ToolIcon) },
    { name: 'Figma', icon: React.createElement(ToolIcon) },
    { name: 'VS Code', icon: React.createElement(ToolIcon) },
    { name: 'Firebase', icon: React.createElement(ToolIcon) },
  ],
  music: [
    // Fix: Use React.createElement instead of JSX for compatibility with .ts files.
    { name: 'Lead Guitar', icon: React.createElement(MusicIcon) },
    { name: 'Komposisi Musik', icon: React.createElement(MusicIcon) },
    { name: 'Produksi Audio', icon: React.createElement(MusicIcon) },
    { name: 'Teori Musik', icon: React.createElement(MusicIcon) },
  ],
};

export const INITIAL_SITE_CONFIG: SiteConfig = {
    logoUrl: 'https://res.cloudinary.com/dtehdl404/image/upload/v1755600955/smekdors_fire_20250819_175433_0000_jawwkt.png',
    socials: {
        email: 'ariwijaya56@guru.smk.belajar.id',
        whatsapp: 'https://wa.me/6282134894442',
        instagram: '#',
        facebook: '#',
        youtube: '#',
        threads: '#',
        x: '#',
        tiktok: '#',
        telegram: '#',
        linkedin: '#',
        github: '#',
    },
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.1944201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f424c4abe321%3A0x2964b73b52d9a51!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1689324838421!5m2!1sid!2sid',
};

export const EBOOKS: Ebook[] = [
  {
    id: 1,
    title: 'Dasar-Dasar Pemrograman Flutter',
    description: 'Buku panduan lengkap untuk memulai pengembangan aplikasi mobile dengan Flutter bagi pemula.',
    coverImageUrl: 'https://picsum.photos/seed/ebook1/400/600',
    pdfUrl: 'https://www.tutorialspoint.com/flutter/flutter_tutorial.pdf',
  },
  {
    id: 2,
    title: 'React Hooks untuk Profesional',
    description: 'Pelajari konsep mendalam dan pola penggunaan React Hooks untuk membangun aplikasi yang efisien.',
    coverImageUrl: 'https://picsum.photos/seed/ebook2/400/600',
    pdfUrl: 'https://www.unf.edu/~wkloster/2220/ppts/c1.pdf', // Placeholder, find a real one
  },
  {
    id: 3,
    title: 'Panduan Praktis C# .NET',
    description: 'Materi ajar esensial untuk membangun aplikasi desktop yang tangguh dengan C# dan .NET Framework.',
    coverImageUrl: 'https://picsum.photos/seed/ebook3/400/600',
    pdfUrl: 'https://www.unf.edu/~wkloster/2220/ppts/c1.pdf', // Placeholder, find a real one
  },
];

export const LEARNING_VIDEOS: LearningVideo[] = [
  {
    id: 1,
    title: 'Video 1: Setup Lingkungan Flutter',
    description: 'Panduan langkah demi langkah untuk menginstal dan mengkonfigurasi Flutter SDK di Windows dan MacOS.',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnailUrl: 'https://picsum.photos/seed/video1/600/400',
  },
  {
    id: 2,
    title: 'Video 2: Widget Dasar di Flutter',
    description: 'Mengenal widget-widget fundamental seperti Container, Row, Column, dan Text untuk membangun UI.',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnailUrl: 'https://picsum.photos/seed/video2/600/400',
  },
  {
    id: 3,
    title: 'Video 3: State Management dengan Provider',
    description: 'Tutorial sederhana mengenai cara mengelola state aplikasi Flutter menggunakan package Provider.',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnailUrl: 'https://picsum.photos/seed/video3/600/400',
  },
];