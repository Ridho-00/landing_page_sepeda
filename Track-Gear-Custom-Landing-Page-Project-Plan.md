# Landing Page "Track & Gear Custom" — Project Plan

Dokumen ini menggabungkan **Requirement List**, **Referensi Tampilan (Design Brief)**, **Tech Stack**, dan **Roadmap Pengembangan** untuk landing page usaha kustomisasi sepeda fixed-gear "Track & Gear Custom".

---

## 1. Requirement List

### 1.1 Tujuan Utama
Landing page berfungsi sebagai **portofolio + funnel konversi**: pengunjung datang, melihat kualitas kerja & layanan, lalu klik tombol untuk chat WhatsApp admin guna konsultasi rakitan.

### 1.2 Struktur Konten (Section)
| Section | Isi |
|---|---|
| **Hero** | Foto close-up detail sepeda fixie, headline kuat ("Rakit Sepeda Impianmu. Cepat, Presisi, Tanpa Rem."), tombol utama **"Konsultasi Sekarang"** |
| **Tentang Kami** | Penjelasan singkat pengalaman modifikasi frame & pemilihan komponen untuk street riding maupun track |
| **Layanan Utama** | 3 layanan: Full Custom Build, Part Upgrades, Maintenance |
| **Galeri/Portofolio** | 4–6 foto hasil rakitan, grid presisi |
| **Testimoni** | 2–3 kutipan pelanggan puas |
| **CTA & Footer** | Ajakan terakhir + link Instagram + alamat bengkel |

### 1.3 Target Aksi Pengunjung
- Klik tombol CTA → langsung terbuka chat WhatsApp admin (dengan pesan default terisi otomatis).

---

## 2. Design Brief (Referensi Tampilan)

| Aspek | Detail |
|---|---|
| **Color Scheme** | Dark mode — latar hitam pekat / abu-abu matte-karbon, agar foto komponen metal (crankset perak, wheelset alloy, frame cat klasik) menonjol |
| **Warna Aksen** | Kuning neon / oranye terang / merah racing — dipakai khusus untuk CTA agar mencolok |
| **Tipografi** | Sans-serif bold, kaku, tegas — gaya streetwear/velodrome (kesan agresif, cepat, modern) |
| **Layout** | Straightforward & rapi, grid presisi di galeri, minim animasi "elemen terbang" berlebihan |
| **Interaksi/Animasi** | Transisi smooth saat scroll, ringan & cepat load — bukan animasi berat yang bikin lag |
| **Gaya Fotografi (placeholder)** | Foto close-up resolusi tinggi menonjolkan tekstur mekanikal: pengelasan frame, mata rantai, hub roda |

---

## 3. Tech Stack

| Layer | Pilihan | Keterangan |
|---|---|---|
| Framework | **Next.js (React)** — alternatif **Astro** jika ingin lebih ringan | Landing page statis, SEO-friendly, cepat di-deploy |
| Styling | **TailwindCSS** | Cepat iterasi dark theme + aksen neon, grid galeri presisi |
| Animasi Scroll | **GSAP + ScrollTrigger** | Efek reveal/parallax saat scroll, ringan & performant |
| Micro-interaction | **Framer Motion** | Hover state, transisi tombol, fade-in card testimoni |
| Font | Google Fonts: **Archivo Black / Anton / Bebas Neue** | Bold, kaku, sesuai identitas fixed-gear |
| Optimasi Gambar | **next/image** (atau Astro Image) | Lazy-load & compress otomatis untuk foto resolusi tinggi |
| Hosting | **Vercel** (atau Netlify) | Auto-deploy dari Git, CDN global, gratis untuk landing page |
| CTA WhatsApp | Native link `wa.me/62xxx?text=...` | Tanpa backend, langsung buka chat dengan pesan default |
| (Opsional) CMS | **Sanity / Contentful** (headless, ringan) | Kalau ke depan owner mau update foto galeri/testimoni sendiri tanpa minta developer |

---

## 4. Roadmap Pengembangan (Step-by-Step)

### Fase 0 — Persiapan (Hari 1)
1. Setup project Next.js + TailwindCSS + konfigurasi dark theme sebagai default.
2. Import font (Archivo Black/Anton/Bebas Neue untuk heading, sans-serif reguler untuk body text).
3. Definisikan design tokens di Tailwind config: warna dasar gelap, warna aksen (pilih satu: kuning neon/oranye/merah racing), spacing & radius konsisten.
4. Siapkan struktur folder komponen per section (Hero, About, Services, Gallery, Testimonials, CTA, Footer).

### Fase 1 — Hero Section (Hari 1–2)
1. Layout full-viewport dengan foto close-up sepeda sebagai background/hero image (kompresi & lazy-load).
2. Headline besar bold + subheadline pendukung.
3. Tombol CTA "Konsultasi Sekarang" dengan warna aksen mencolok, link langsung ke `wa.me`.
4. Animasi masuk (fade-in/slide-up ringan) saat halaman pertama load — pakai Framer Motion.

### Fase 2 — Tentang Kami & Layanan Utama (Hari 2–3)
1. Section "Tentang Kami": teks singkat + mungkin 1 foto pendukung (misal proses pengerjaan).
2. Section "Layanan Utama": 3 card (Full Custom Build, Part Upgrades, Maintenance) — ikon/foto kecil + deskripsi singkat per layanan.
3. Animasi scroll-reveal (GSAP ScrollTrigger): card muncul satu-satu / fade-in saat masuk viewport.

### Fase 3 — Galeri/Portofolio (Hari 3–4)
1. Grid galeri presisi (misal 3 kolom desktop, 2 kolom tablet, 1 kolom mobile) untuk 4–6 foto.
2. Hover effect pada tiap foto (zoom halus / overlay caption singkat) — subtle, tidak berlebihan.
3. Optimasi gambar wajib di section ini (foto resolusi tinggi = paling berat), pakai `next/image` dengan lazy loading.
4. (Opsional) klik foto buka lightbox/modal untuk lihat lebih detail.

### Fase 4 — Testimoni (Hari 4)
1. 2–3 card kutipan pelanggan — bisa carousel simple atau grid statis tergantung jumlah testimoni.
2. Animasi fade-in saat scroll masuk section ini.

### Fase 5 — CTA Akhir & Footer (Hari 4–5)
1. Section CTA penutup: ajakan terakhir + tombol WhatsApp (ulang, karena ini titik konversi kedua sebelum pengunjung keluar halaman).
2. Footer: link Instagram, alamat bengkel, copyright.

### Fase 6 — Polish Interaksi & Animasi (Hari 5–6)
1. Review semua transisi scroll — pastikan smooth, tidak lag, dan tidak "berisik" (sesuai request: minim animasi elemen terbang).
2. Tambahkan micro-interaction halus: hover state tombol, underline animasi pada link, subtle parallax di hero (opsional).
3. Uji performa loading (Lighthouse score) — pastikan foto ter-compress optimal & animasi tidak menurunkan performa.

### Fase 7 — Responsive & Testing (Hari 6–7)
1. Test tampilan di mobile, tablet, desktop — pastikan grid galeri & layout hero tetap rapi di semua ukuran layar.
2. Test tombol WhatsApp di berbagai device (pastikan link `wa.me` terbuka dengan benar di mobile & desktop).
3. Cross-browser check (Chrome, Safari, Firefox).

### Fase 8 — Deploy & Go-Live (Hari 7)
1. Push ke repository Git.
2. Deploy ke Vercel/Netlify — hubungkan domain custom jika sudah ada.
3. Setup basic SEO: meta title, description, Open Graph image (untuk preview bagus saat link dishare di Instagram/WhatsApp).
4. Final review bareng owner sebelum go-live.

---

## 5. Catatan Tambahan
- Estimasi total ±1 minggu kerja untuk 1 developer/frontend engineer, karena scope-nya single-page dan tidak butuh backend.
- Prioritaskan **optimasi gambar** sejak awal — ini landing page dengan konten visual berat (foto metal close-up), jangan sampai loading lambat menghilangkan kesan "cepat, presisi" yang justru jadi brand message.
- Animasi GSAP/Framer Motion tetap harus dijaga agar **subtle & fungsional** — sesuai brief owner yang eksplisit minta "tidak perlu banyak animasi elemen terbang", jadi fokus ke smooth scroll transition, bukan animasi ramai.
- Kalau owner nanti mau sering ganti foto galeri/testimoni sendiri tanpa minta bantuan developer, pertimbangkan tambah headless CMS ringan di fase lanjutan (bukan wajib di versi awal).
