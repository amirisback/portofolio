## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh fotografer / videografer / arsitek / desainer interior / EO & WO / freelancer)
- **Jenis Website:** Portofolio
- **Bentuk:** Galeri karya visual, studi kasus pengerjaan, dan testimoni klien.
- **Alasan:** Membuktikan kualitas eksekusi secara visual sebelum calon klien memutuskan menghubungi.
- **Cocok Untuk:** Fotografer, videografer, arsitek, desainer interior, EO/WO, freelancer.
- **Objective:** Membangun website Portofolio berfokus visual yang menampilkan galeri karya terkurasi, studi kasus pengerjaan detail, serta testimoni klien untuk meyakinkan calon klien sebelum menghubungi.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Calon klien individu maupun korporat yang menilai kualitas estetika, detail pengerjaan, dan rekam jejak sebelum mengajak kerja sama.
- **Tujuan Bisnis:** Membuktikan kualitas eksekusi secara visual, menaikkan nilai tawar (positioning), dan mendorong calon klien mengirim brief proyek.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Hero editorial dengan karya terbaik, ringkasan spesialisasi, kurasi featured projects, highlight testimoni klien, dan CTA diskusi proyek.
2. **Galeri Karya** (`/karya`) — Koleksi karya visual dengan filter kategori, tampilan grid/masonry responsif, dan fitur preview lightbox.
3. **Detail Studi Kasus** (`/karya/[slug]`) — Informasi proyek (klien, tahun, lokasi/peran), latar belakang/brief, proses pengerjaan, galeri visual penuh, hasil akhir, dan testimoni spesifik klien.
4. **Tentang & Layanan** (`/tentang`) — Profil kreator/studio, pendekatan kerja, penghargaan/publikasi, dan daftar layanan yang ditawarkan.
5. **Kontak & Brief Proyek** (`/kontak`) — Form kirim brief singkat (jenis proyek, estimasi jadwal, rentang budget, pesan) serta tombol cepat ke WhatsApp/Email/Instagram.

### Fitur Utama
- [ ] Galeri karya visual responsif dengan filter kategori instan
- [ ] Modal Lightbox interaktif untuk inspeksi detail gambar (next/prev & keyboard navigation)
- [ ] Halaman studi kasus terstruktur (Brief -> Proses -> Hasil -> Testimoni)
- [ ] Bagian testimoni klien dengan identitas & proyek terkait
- [ ] Form brief proyek dengan indikator status ketersediaan slot proyek

### Desain & UI

- **Style:** Editorial Minimalis & Visual-First — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Netral editorial agar warna karya visual menjadi pusat perhatian — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau paduan serif + sans-serif elegan dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web
- Website portofolio studio kreatif/arsitek/fotografer bergaya editorial dengan ruang napas (whitespace) lega dan tipografi tajam.
