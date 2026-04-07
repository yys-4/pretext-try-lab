# Prompt untuk Claude Code — Polish & Restructure Final

> Paste langsung ke Claude Code. Tidak perlu modifikasi, tapi baca catatan
> di bagian bawah jika ada kondisi khusus di project kamu.

---

## PROMPT

Kita sudah punya project Astro magazine yang berjalan lengkap dengan semua efek
Pretext (Masonry Grid, Virtual Reader, Float Article, Shrink-Wrap Bubble).
Sekarang lakukan restructure dan polish menyeluruh berikut ini.

---

### 1. Reorganisasi konten artikel

Buat folder khusus untuk semua aset artikel:

```
src/content/
└── articles/
    └── [slug]/
        ├── index.md          ← draft artikel (pindahkan dari lokasi lama)
        └── assets/
            └── *.{jpg,png,webp}   ← semua gambar artikel ini
```

- Pindahkan semua file `.md` artikel yang sudah ada ke struktur ini
- Pindahkan semua gambar yang direferensikan artikel ke folder `assets/` masing-masing
- Update semua import path dan referensi gambar di seluruh codebase agar tidak ada
  yang broken setelah pemindahan
- Pastikan Astro Content Collections config di `src/content/config.ts` sudah
  mendefinisikan schema collection `articles` dengan field:
  `title`, `excerpt`, `publishedAt`, `featuredImage`, `tags`, `pretextFont`

---

### 2. Pisahkan setiap demo efek Pretext menjadi halaman dedicated

Buat route baru untuk masing-masing efek:

```
src/pages/
├── index.astro                    ← home (diubah, lihat poin 3)
├── artikel/[slug].astro           ← artikel reader (sudah ada)
└── demo/
    ├── masonry.astro              ← demo Masonry Grid
    ├── virtual-reader.astro       ← demo Virtual Reader
    ├── float-article.astro        ← demo Float Article
    └── shrink-bubble.astro        ← demo Shrink-Wrap Bubble
```

Untuk setiap halaman demo:
- Gunakan konten dummy yang **panjang dan bervariasi** (bukan lorem ipsum generik —
  gunakan teks berbahasa Indonesia yang natural, minimal 400 kata per demo)
- Tampilkan efek secara **full-page, maksimal, tanpa distraksi** — bukan card kecil
- Sertakan panel kecil di pojok kanan bawah yang menampilkan live metric Pretext:
  ```
  prepare(): Xms  |  layout(): X.XXms  |  paragraphs: N  |  reflow: 0
  ```
- Tambahkan tombol "← Kembali ke Home" di pojok kiri atas, subtle

**Khusus Float Article (`demo/float-article.astro`):**
Ini yang paling perlu diperhatikan. Implementasi sebelumnya kemungkinan belum
maksimal karena CSS float biasa masih ikut campur. Lakukan ini:
- Hapus semua CSS `float` dari komponen ini
- Implementasikan ulang layout murni via `layoutNextLine()` per baris:
  - Setiap baris teks jadi `<span>` dengan `position: absolute`
  - `x` dan `width` tiap baris dikalkulasi Pretext, bukan CSS
  - Gambar diposisikan `absolute` di sisi kiri atau kanan
  - `width` baris = `containerWidth - imageWidth - 24px gap` selama `y < imageBottom`
  - `width` baris = `containerWidth` setelah melewati gambar
- Demonstrasikan dengan dua gambar sekaligus di posisi berbeda (kiri dan kanan)
  agar efek wrapping terlihat jelas di dua titik berbeda dalam artikel
- Tambahkan toggle di UI: "CSS Float vs Pretext" — user bisa switch dan lihat
  perbedaan pixel-level antara keduanya

---

### 3. Redesign halaman Home (`index.astro`)

Home sekarang berfungsi sebagai **navigation hub** sekaligus **showcase ringkas**
masing-masing efek. Struktur:

```
[Hero]
  Nama magazine + tagline
  Satu kalimat tentang teknologi di baliknya (Pretext)

[Demo Navigation — 4 section, masing-masing full-width strip]
  Setiap strip berisi:
  - Judul efek (misal: "Masonry Layout")
  - Deskripsi singkat 2 kalimat: apa yang dilakukan & kenapa itu menarik
  - Preview LIVE mini dari efek tersebut (bukan screenshot, bukan ilustrasi)
    · Masonry: grid kecil 6 card real
    · Virtual Reader: satu paragraf dengan progress bar aktif
    · Float Article: satu blok teks + gambar dengan wrapping aktif
    · Shrink Bubble: dua-tiga kutipan dengan lebar yang shrink-wrap
  - Tombol "Lihat Demo Penuh →" yang navigasi ke /demo/[nama]

[Artikel Section]
  Heading: "Tulisan"
  Grid 2 kolom dari artikel di src/content/articles/
  Setiap card: judul, excerpt (2 baris, shrink-wrapped), tanggal, tag
  Card diklik → /artikel/[slug]
```

---

### 4. Konsistensi komponen dan DRY cleanup

- Pastikan semua komponen Pretext menggunakan `PretextIsland.ts` yang sama
  untuk `prepare()` dan cache — tidak ada yang import langsung dari `@chenglou/pretext`
  kecuali `PretextIsland.ts` itu sendiri
- Semua font string harus dari satu constant: `export const FONTS` di `PretextIsland.ts`
  ```typescript
  export const FONTS = {
    body: "18px 'DM Sans'",
    display: "500 32px 'Editorial New'",
    caption: "14px 'DM Sans'",
  } as const
  ```
- `ResizeObserver` callback di semua komponen harus debounced 150ms agar tidak
  trigger ratusan recalculation saat user drag resize window

---

### 5. Navigasi global

Tambahkan nav bar tipis di `MagazineLayout.astro`:

```
[Nama Magazine]    Masonry · Virtual Reader · Float Article · Shrink Bubble · Tulisan
```

- Sticky, background blur ringan (`backdrop-filter: blur(8px)`)
- Aktif state untuk route yang sedang dibuka
- Mobile: hamburger menu yang collapse ke drawer
- Gunakan Astro `<ViewTransitions />` untuk transisi antar halaman demo

---

### 6. Verifikasi akhir setelah semua perubahan

Jalankan checklist ini dan report hasilnya:

- [ ] Semua route (`/`, `/demo/*`, `/artikel/[slug]`) bisa diakses tanpa error
- [ ] Tidak ada broken image path setelah reorganisasi folder
- [ ] `console` bebas dari error dan warning di semua halaman
- [ ] `reflow: 0` terkonfirmasi di panel metric semua halaman demo
- [ ] Semua link navigasi berfungsi, termasuk back button di halaman demo
- [ ] TypeScript: `astro check` lulus tanpa error
- [ ] Tidak ada `any` type yang tersisa

---

> **Catatan konteks untuk Claude Code:**
> Project ini adalah Astro 4 + TypeScript dengan library `@chenglou/pretext`.
> Semua Pretext operation berjalan di client-side (butuh Canvas API).
> Gunakan `client:load` directive untuk island yang butuh Pretext langsung saat halaman load,
> `client:visible` untuk komponen yang boleh lazy.
> Jangan sentuh `astro.config.mjs` kecuali ada kebutuhan eksplisit dari perubahan di atas.
