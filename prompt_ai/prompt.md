Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Portofolio
- **Bentuk:** Galeri karya visual, studi kasus pengerjaan, dan testimoni klien.
- **Alasan:** Membuktikan kualitas eksekusi secara visual sebelum calon klien memutuskan menghubungi.
- **Cocok Untuk:** Fotografer, videografer, arsitek, desainer interior, EO/WO, freelancer.

## ⚠️ Constraints & Rules

- Prioritaskan **kualitas presentasi visual** (layout galeri masonry/bento, lightbox zoom resolusi tinggi, rasio gambar konsisten, optimasi `next/image`).
- Setiap karya unggulan wajib memiliki halaman **studi kasus mendalam** (Brief/Tantangan -> Proses Eksekusi -> Hasil Visual -> Dampak/Testimoni Klien).
- Sertakan filter kategori karya agar calon klien mudah menilai spesialisasi yang relevan dengan proyek mereka.
- Pastikan CTA untuk menghubungi/booking konsultasi proyek mudah dijangkau setelah calon klien melihat karya.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk daftar proyek/karya visual, kategori, detail studi kasus (tantangan, solusi, deliverables, galeri before/after), testimoni klien, dan informasi kontak/ketersediaan proyek.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`header`, `footer`, `project-card`, `lightbox-modal`, `testimonial-card`, dll)
  3. Buat halaman satu per satu (`/`, `/karya`, `/karya/[slug]`, `/tentang`, `/kontak`)
  4. Polish: animasi transisi elegan, hover micro-interactions, responsive check
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
