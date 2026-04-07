# Pretext Magazine — Scaffolding & Agent Prompt

## Stack Pilihan: Astro 4 + TypeScript (Vanilla)

**Alasan:**
- Astro = zero JS by default, perfect untuk konten magazine
- Island architecture: Pretext hanya di-load pada komponen yang butuh
- Output HTML statis = cepat, SEO-friendly, ideal untuk tulisan panjang
- TypeScript native, tanpa framework overhead

---

## Struktur Direktori

```
pretext-magazine/
├── src/
│   ├── components/
│   │   ├── MasonryGrid.astro          # Layout masonry via Pretext walkLineRanges
│   │   ├── FloatArticle.astro         # Teks flow di sekitar gambar (layoutNextLine)
│   │   ├── VirtualReader.astro        # Virtual scroll tanpa reflow
│   │   ├── ShrinkBubble.astro         # Shrink-wrap bubble kutipan
│   │   └── PretextIsland.ts           # Shared Pretext bootstrap + cache manager
│   ├── layouts/
│   │   └── MagazineLayout.astro       # Shell utama: font, warna, grid global
│   ├── pages/
│   │   └── index.astro                # Landing page: hero + masonry preview
│   │   └── artikel/[slug].astro       # Dynamic route untuk tiap artikel
│   └── content/
│       └── articles/
│           └── tulisan-pertama.md     # Artikel markdown kamu
├── public/
│   └── fonts/                         # Self-hosted fonts (woff2)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Dependency

```json
{
  "dependencies": {
    "astro": "^4.0.0",
    "@chenglou/pretext": "latest"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

---

## Peta Implementasi Pretext per Fitur

### 1. Virtual Scroll (`VirtualReader.astro`)
```
prepare() dipanggil sekali untuk seluruh konten artikel
→ layout(prepared, containerWidth, lineHeight) dipanggil per item
→ Tinggi tiap paragraph diketahui sebelum render
→ IntersectionObserver hanya me-render paragraph yang visible
→ Placeholder div dengan tinggi exact menggantikan paragraph off-screen
```

### 2. Teks Flow di Sekitar Gambar (`FloatArticle.astro`)
```
prepareWithSegments() untuk tiap paragraf
→ layoutNextLine(prepared, cursor, width) dipanggil per baris
→ width = (y < image.bottom) ? (containerWidth - imageWidth - gap) : containerWidth
→ Setiap baris diposisikan secara manual ke Canvas atau ke DOM dengan position:absolute
```

### 3. Masonry Grid (`MasonryGrid.astro`)
```
Untuk setiap card artikel di landing page:
→ prepare(title + excerpt, font) 
→ layout(prepared, cardWidth, lineHeight)
→ height diketahui → kolom masonry disusun tanpa DOM read
→ ResizeObserver trigger recalculation jika viewport berubah
```

### 4. Shrink-Wrap Bubble (`ShrinkBubble.astro`)
```
walkLineRanges(prepared, maxWidth, line => { ... })
→ Binary search lebar optimal: cari lebar terkecil dimana lineCount tidak bertambah
→ Set bubble width = maxLineWidth + padding
→ Bubble mengikuti konten persis, tidak ada whitespace sia-sia
```

---

## PretextIsland.ts — Shared Bootstrap

```typescript
// src/components/PretextIsland.ts
import { prepare, prepareWithSegments, layout, clearCache, setLocale } from '@chenglou/pretext'

// Set locale ke Indonesian
setLocale('id-ID')

// Cache layer (selain internal cache Pretext, untuk referensi per komponen)
const componentCache = new Map<string, ReturnType<typeof prepare>>()

export function getPrepared(text: string, font: string) {
  const key = `${font}::${text}`
  if (!componentCache.has(key)) {
    componentCache.set(key, prepare(text, font))
  }
  return componentCache.get(key)!
}

// Cleanup saat navigasi (Astro View Transitions)
document.addEventListener('astro:before-swap', () => {
  clearCache()
  componentCache.clear()
})
```

---

## Design System (CSS Variables)

```css
/* MagazineLayout.astro <style is:global> */
:root {
  /* Typography — Editorial modern ala Wired */
  --font-display: 'Editorial New', 'Playfair Display', Georgia, serif;
  --font-body: 'Söhne', 'GT America', 'DM Sans', sans-serif;
  --font-mono: 'iA Writer Mono', 'JetBrains Mono', monospace;

  /* Type scale — fluid */
  --text-hero: clamp(3.5rem, 8vw, 7rem);
  --text-h1: clamp(2rem, 4vw, 3.5rem);
  --text-body: clamp(1rem, 1.2vw, 1.125rem);
  --leading-body: 1.75;

  /* Palette — high contrast editorial */
  --ink: #0A0A0A;
  --paper: #F5F2ED;
  --accent: #C8370A;        /* Wired-esque merah bata */
  --accent-muted: #E8C5B8;
  --surface: #FFFFFF;
  --muted: #6B6860;

  /* Grid */
  --col: 8;
  --gutter: clamp(1rem, 2vw, 2rem);
  --max-prose: 72ch;
}
```

---

## Checklist Implementasi (Urutan)

```
[ ] 1. Init project: npm create astro@latest pretext-magazine
[ ] 2. Install @chenglou/pretext
[ ] 3. Setup MagazineLayout.astro (shell, font, CSS vars)
[ ] 4. Buat PretextIsland.ts (shared prepare + cache)
[ ] 5. Implementasi MasonryGrid (landing page)
[ ] 6. Implementasi ShrinkBubble (kutipan pendek)
[ ] 7. Implementasi FloatArticle (artikel utama)
[ ] 8. Implementasi VirtualReader (artikel panjang)
[ ] 9. Tambahkan View Transitions (Astro built-in)
[ ] 10. Tambahkan ResizeObserver untuk recalculation
[ ] 11. Performance audit: ukur reflow count sebelum/sesudah
[ ] 12. Deploy ke Netlify / Vercel
```

---

## PROMPT UNTUK AGENT

Salin prompt di bawah ini dan berikan ke coding agent kamu (Claude Code, Cursor, Codex, dll).
Ganti bagian dalam kurung siku `[...]` sesuai kebutuhan.

---

### PROMPT 1 — Project Init & Foundation

```
Kamu adalah senior frontend engineer yang membangun magazine landing page editorial modern 
(referensi: The Verge, Wired) menggunakan Astro 4 + TypeScript.

TUGAS PERTAMA: Setup foundation project.

1. Inisialisasi project Astro baru dengan TypeScript strict mode.
2. Install dependency: @chenglou/pretext
3. Buat file struktur berikut:
   src/
   ├── components/PretextIsland.ts
   ├── layouts/MagazineLayout.astro
   └── pages/index.astro

4. Di MagazineLayout.astro, terapkan design system berikut:
   - Font display: 'Editorial New' (serif dramatis) dengan fallback Playfair Display
   - Font body: 'Söhne' atau 'DM Sans' (clean grotesque)
   - Palet: background #F5F2ED (paper), ink #0A0A0A, accent #C8370A
   - Layout: CSS Grid 12 kolom dengan fluid gutter
   - Fluid type scale menggunakan clamp()

5. Di PretextIsland.ts, buat shared module:
   - Import prepare, prepareWithSegments, layout, clearCache, setLocale dari @chenglou/pretext
   - setLocale('id-ID')
   - Buat fungsi getPrepared(text, font) dengan Map cache layer
   - Export semua yang dibutuhkan komponen lain
   - Tambahkan cleanup listener untuk astro:before-swap

6. Di index.astro, buat hero section sederhana sebagai placeholder.

Pastikan semua TypeScript type-safe, tidak ada any. Gunakan import type dimana relevan.
```

---

### PROMPT 2 — Masonry Grid (Landing Page)

```
Lanjutkan project Astro magazine. Implementasikan MasonryGrid.astro.

KONTEKS:
- Library yang digunakan: @chenglou/pretext
- Shared module sudah ada di src/components/PretextIsland.ts
- Ini adalah komponen client-side island (gunakan <script> di dalam .astro)

TUGAS: Buat MasonryGrid.astro yang:

1. Menerima props: articles: Array<{ title: string, excerpt: string, image?: string, slug: string }>

2. Di client script:
   - Import { prepare, layout } from '@chenglou/pretext'
   - Untuk setiap artikel card, panggil prepare(title + ' ' + excerpt, fontString)
   - Gunakan layout(prepared, cardWidth, lineHeight) untuk mendapat height tiap card
   - Susun card ke dalam N kolom masonry TANPA membaca DOM sama sekali
   - Gunakan position: absolute untuk menempatkan tiap card berdasarkan height kalkulasi
   - Kolom = 1 pada mobile, 2 pada tablet, 3 pada desktop

3. Tambahkan ResizeObserver yang re-kalkulasi layout saat container width berubah

4. Animasi: card fade+translate masuk secara staggered saat pertama kali load

5. Style: editorial card dengan tipografi kuat, hover state yang subtle tapi berkesan

Jangan gunakan CSS masonry (columns: 3) — harus murni Pretext-driven layout.
Log ke console berapa ms yang dihemat vs getBoundingClientRect untuk perbandingan.
```

---

### PROMPT 3 — Shrink-Wrap Bubble Kutipan

```
Lanjutkan project Astro magazine. Implementasikan ShrinkBubble.astro.

KONTEKS:
- Library: @chenglou/pretext, fungsi yang relevan: prepareWithSegments, walkLineRanges

TUGAS: Buat ShrinkBubble.astro untuk pull-quote / kutipan penting dalam artikel.

1. Props: quote: string, attribution?: string, maxWidth?: number (default 600)

2. Implementasi shrink-wrap via binary search:
   - walkLineRanges(prepared, testWidth, line => { ... }) dipanggil berulang
   - Binary search antara minWidth (200px) dan maxWidth
   - Target: lebar terkecil dimana lineCount tidak bertambah dibanding maxWidth
   - Set width bubble = hasil binary search + horizontal padding
   - Ini membuat bubble "memeluk" teks persis tanpa whitespace sia-sia

3. Style kutipan: 
   - Font display besar (2rem+), italic
   - Border-left tebal dengan warna accent
   - Centered di artikel dengan margin generous
   - Attribution di bawah, font body kecil, muted color

4. Harus responsive: recalculate saat ResizeObserver trigger

5. Tambahkan transisi smooth saat width berubah (CSS transition: width)

Sertakan komentar kode yang menjelaskan mengapa binary search lebih efisien 
daripada iterasi linear untuk use case ini.
```

---

### PROMPT 4 — Teks Flow di Sekitar Gambar

```
Lanjutkan project Astro magazine. Implementasikan FloatArticle.astro.

KONTEKS:
- Library: @chenglou/pretext
- Fungsi kunci: prepareWithSegments, layoutNextLine
- Ini menggantikan CSS float yang tidak akurat untuk teks panjang kompleks

TUGAS: Buat FloatArticle.astro untuk artikel dengan gambar yang ditabrak teks.

1. Props:
   - content: string (teks artikel, bisa panjang)  
   - floatImage: { src: string, alt: string, width: number, height: number, side: 'left' | 'right' }
   - font: string (default: '18px "DM Sans"')
   - lineHeight: number (default: 30)

2. Implementasi layout manual via Canvas rendering:
   - prepareWithSegments(content, font)
   - Loop menggunakan layoutNextLine() dengan width yang berbeda:
     - Jika y < floatImage.height + imageTopOffset: width = containerWidth - floatImage.width - gap
     - Jika y >= floatImage.height + imageTopOffset: width = containerWidth
   - Render setiap line.text ke Canvas atau ke DOM <span> dengan position absolute

3. Untuk DOM rendering (lebih mudah di-style):
   - Setiap line jadi <span style="position:absolute; top:{y}px; left:{x}px; width:{lineWidth}px">
   - Container relatif dengan height = total kalkulasi

4. Gambar diposisikan absolute, z-index di atas placeholder tapi di bawah teks tidak ada
   
5. Style: typographic, seperti artikel majalah cetak, drop cap pada paragraf pertama

Pastikan hasilnya pixel-perfect: tidak ada teks yang overlap dengan gambar,
tidak ada gap aneh, bahkan untuk teks berbahasa Indonesia yang panjang-panjang.
```

---

### PROMPT 5 — Virtual Reader (Artikel Panjang)

```
Lanjutkan project Astro magazine. Implementasikan VirtualReader.astro.

KONTEKS:
- Library: @chenglou/pretext  
- Fungsi kunci: prepare, layout
- Ini adalah killer feature: artikel panjang tanpa reflow sama sekali

TUGAS: Buat VirtualReader.astro untuk membaca artikel panjang secara efisien.

1. Props: paragraphs: string[] (artikel sudah dipecah per paragraf)

2. Fase kalkulasi (satu kali, sebelum render):
   - Untuk setiap paragraf: prepare(text, font)
   - layout(prepared, containerWidth, lineHeight) → simpan { height, lineCount }
   - Hitung offsetTop akumulatif setiap paragraf
   - Total scroll height = sum semua height + spacing

3. Virtualisasi:
   - Render HANYA paragraf yang visible dalam viewport + overscan 2 paragraf
   - Paragraf off-screen = <div style="height: {exactHeight}px"> (placeholder)
   - IntersectionObserver watch top/bottom sentinel
   - Saat scroll, swap placeholder ↔ konten aktual

4. ResizeObserver:
   - Saat container width berubah, recalculate SEMUA height (murni aritmatika, cepat)
   - Re-scroll ke posisi yang tepat menggunakan offset ratio

5. Progress indicator:
   - Reading progress bar di top (berdasarkan scroll position)
   - "X menit baca" kalkulasi dari total lineCount × lineHeight / readingSpeed

6. Style: clean reading experience, max-width 72ch, comfortable leading,
   font size yang bisa di-adjust via CSS variable

Tambahkan console.time() untuk benchmark: berapa ms total kalkulasi height 
vs jika menggunakan getBoundingClientRect untuk 100 paragraf?
```

---

### PROMPT 6 — Polish & Integration

```
Lanjutkan project Astro magazine. Integrasikan semua komponen dan polish final.

TUGAS:

1. index.astro — Landing page lengkap:
   - Hero section: judul magazine besar, tagline, satu artikel featured
   - MasonryGrid dengan 6 artikel dummy (gunakan Lorem Ipsum bahasa Indonesia)
   - Footer minimal

2. src/pages/artikel/[slug].astro:
   - Dynamic route untuk artikel
   - Gunakan FloatArticle untuk paragraf yang punya gambar
   - Gunakan VirtualReader untuk sisa paragraf panjang
   - Gunakan ShrinkBubble untuk blockquote dalam artikel
   - Reading progress bar (dari VirtualReader)

3. Astro View Transitions:
   - Tambahkan <ViewTransitions /> di MagazineLayout
   - Animasi transisi halaman: fade untuk hero, slide untuk artikel
   - Cleanup Pretext cache di astro:before-swap

4. Performance audit di console:
   - Total reflow count (harus 0 dari Pretext operations)
   - Time untuk kalkulasi 100 paragraph heights
   - Perbandingan: estimasi waktu jika pakai DOM measurement

5. Meta & SEO:
   - Open Graph tags
   - Canonical URL
   - JSON-LD untuk Article schema

Pastikan Lighthouse score > 95 untuk Performance dan Accessibility.
Tidak boleh ada layout shift yang terukur (CLS = 0) — ini justru keunggulan Pretext.
```

---

## Catatan untuk Agent

**Jangan lupa:**
- Semua Pretext operation harus di client-side script (butuh browser Canvas API)
- Gunakan `client:load` atau `client:visible` directive di Astro untuk islands
- `prepare()` mahal, `layout()` murah — jangan panggil `prepare()` di dalam loop resize
- `clearCache()` wajib dipanggil saat navigasi untuk free memory
- Font string di Pretext harus sama persis dengan `ctx.font` format: `"18px 'DM Sans'"`
- Test dengan teks Indonesia panjang — Pretext handle ini dengan baik

**Urutan pengerjaan yang direkomendasikan:**
Prompt 1 → 2 → 3 → 4 → 5 → 6

Setiap prompt adalah satu sesi agent yang independen, tapi pastikan file dari sesi sebelumnya sudah ada sebelum lanjut ke prompt berikutnya.
