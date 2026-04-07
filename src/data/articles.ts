/**
 * articles.ts — Article data untuk magazine
 * 
 * Dalam produksi, ini bisa diganti dengan:
 * - Content Collections dari Astro
 * - Data dari headless CMS
 * - Markdown files dengan frontmatter
 */

export interface ArticleData {
  title: string
  subtitle: string
  author: string
  date: string
  heroImage?: string
  floatImage?: {
    src: string
    alt: string
    width: number
    height: number
    side: 'left' | 'right'
  }
  leadParagraph: string
  blockquote?: {
    quote: string
    attribution?: string
  }
  paragraphs: string[]
}

export const articlesData: Record<string, ArticleData> = {
  'tipografi-era-digital': {
    title: 'Tipografi dalam Era Digital',
    subtitle: 'Bagaimana teknologi mengubah cara kita membaca dan menulis',
    author: 'Adi Pratama',
    date: '31 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=600&fit=crop',
    floatImage: {
      src: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300&h=400&fit=crop',
      alt: 'Buku tipografi klasik',
      width: 280,
      height: 350,
      side: 'left'
    },
    leadParagraph: `Revolusi digital telah mengubah segalanya — termasuk cara kita berinteraksi dengan huruf. Dari mesin cetak Gutenberg yang mengawali era komunikasi massa, hingga layar retina yang mampu menampilkan detail sub-piksel, perjalanan tipografi terus berevolusi mengikuti zaman.

Dalam dunia web modern, tantangan tipografi menjadi semakin kompleks. Kita tidak lagi hanya memikirkan pilihan font dan leading, tapi juga harus mempertimbangkan loading performance, variable fonts, responsive scaling, dan yang paling penting: bagaimana memastikan teks tampil sempurna tanpa layout shift yang mengganggu pengalaman membaca.`,
    blockquote: {
      quote: 'Tipografi yang baik adalah tipografi yang tidak terlihat. Ia membawa pembaca menyelami konten tanpa disadari.',
      attribution: 'Beatrice Warde'
    },
    paragraphs: [
      'Sejarah tipografi dimulai jauh sebelum era digital. Ketika Johannes Gutenberg menemukan mesin cetak bergerak sekitar tahun 1440, ia tidak hanya menciptakan teknologi baru — ia membuka pintu menuju demokratisasi pengetahuan. Buku yang sebelumnya hanya bisa dimiliki kalangan elit, kini bisa diproduksi massal.',

      'Prinsip-prinsip tipografi yang dikembangkan oleh para master typographer seperti Claude Garamond, Giambattista Bodoni, dan Eric Gill masih relevan hingga hari ini. Hierarchy, rhythm, contrast, dan whitespace — semua elemen ini tetap menjadi fondasi desain tipografi yang baik.',

      'Namun era digital membawa tantangan unik. Layar bukanlah kertas. Cahaya dipancarkan, bukan dipantulkan. Resolusi bervariasi dari 72 PPI hingga lebih dari 400 PPI. Font harus di-load, yang berarti ada kemungkinan FOUT (Flash of Unstyled Text) atau FOIT (Flash of Invisible Text).',

      'Web fonts mengubah landscape tipografi digital. Sebelum CSS @font-face, kita terjebak dengan "web-safe fonts" yang jumlahnya sangat terbatas. Arial, Times New Roman, Verdana — pilihan yang membosankan untuk desainer manapun.',

      'Google Fonts, Adobe Fonts, dan layanan serupa membuka akses ke ribuan typeface berkualitas. Tapi akses ini datang dengan cost: setiap font adalah file yang harus di-download, menambah waktu loading halaman.',

      'Variable fonts adalah terobosan terbaru yang menjanjikan. Satu file font dapat mengandung multiple weights, widths, dan bahkan styles. Ini berarti lebih sedikit requests, ukuran file lebih kecil secara keseluruhan, dan fleksibilitas desain yang lebih besar.',

      'Di sinilah library seperti Pretext menjadi game-changer. Dengan kemampuan menghitung dimensi teks tanpa rendering DOM, kita bisa pre-calculate layout dan menghilangkan layout shift sepenuhnya. CLS (Cumulative Layout Shift) mendekati nol.',

      'Responsive typography adalah topik yang sering diperdebatkan. Haruskah kita menggunakan breakpoints untuk mengubah font size? Ataukah fluid typography dengan clamp() adalah jawaban yang lebih elegan?',

      'Argumen untuk fluid typography cukup kuat. Alih-alih "jumping" antara fixed sizes di breakpoints tertentu, ukuran font berubah secara smooth mengikuti viewport width. Ini menciptakan pengalaman yang lebih natural.',

      'Accessibility dalam tipografi tidak boleh diabaikan. Contrast ratio minimum 4.5:1 untuk teks normal (WCAG AA), font size yang cukup besar, line height yang nyaman, dan column width yang tidak terlalu lebar — semua ini berkontribusi pada keterbacaan.',

      'Bahasa Indonesia memiliki karakteristik unik dalam tipografi. Kata-kata panjang seperti "mempertanggungjawabkan" atau "berkesinambungan" membutuhkan penanganan hyphenation yang baik. Pretext mendukung soft hyphen untuk memberikan hint breaking point.',

      'Masa depan tipografi digital terlihat cerah. Dengan adopsi variable fonts yang semakin luas, kemampuan kalkulasi client-side yang semakin powerful, dan library seperti Pretext yang menghilangkan reflow, kita bisa menciptakan pengalaman membaca digital yang menyaingi kualitas cetak.',

      'Pada akhirnya, tipografi yang baik adalah tipografi yang melayani konten. Tidak mencolok, tidak mengganggu, tapi membantu pembaca menyerap informasi dengan efisien dan nyaman. Itulah standar yang harus kita kejar.',
    ]
  },

  'arsitektur-informasi': {
    title: 'Arsitektur Informasi',
    subtitle: 'Seni menyusun konten agar mudah dinavigasi dan dipahami',
    author: 'Maya Sari',
    date: '29 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1200&h=600&fit=crop',
    leadParagraph: `Arsitektur informasi adalah disiplin yang sering diabaikan namun fundamental dalam desain digital. Seperti arsitektur bangunan yang menentukan bagaimana orang bergerak dalam ruang fisik, arsitektur informasi menentukan bagaimana pengguna bernavigasi dalam ruang digital.

Dalam konteks website atau aplikasi, arsitektur informasi mencakup struktur navigasi, hierarki konten, sistem kategorisasi, dan alur pengguna dari satu halaman ke halaman lain.`,
    blockquote: {
      quote: 'Pengguna tidak ingin berpikir. Mereka ingin menemukan apa yang dicari dengan usaha minimal.',
      attribution: "Steve Krug"
    },
    paragraphs: [
      'Prinsip pertama arsitektur informasi adalah memahami mental model pengguna. Bagaimana mereka mengkategorikan informasi dalam pikiran mereka? Apa yang mereka harapkan ketika mengklik link tertentu? Mental model yang salah alignment dengan struktur situs akan menyebabkan frustrasi.',

      'Card sorting adalah metode research populer untuk memahami bagaimana pengguna mengelompokkan informasi. Peserta diberikan kartu-kartu berisi item konten dan diminta menyusunnya dalam kategori yang masuk akal bagi mereka.',

      'Sitemap adalah artefak utama dalam arsitektur informasi. Ini adalah representasi visual dari struktur hierarki situs, menunjukkan bagaimana halaman-halaman terhubung satu sama lain.',

      'Navigasi adalah implementasi konkret dari arsitektur informasi. Navigation bar, breadcrumbs, sidebar menu, footer links — semua ini adalah manifestasi dari keputusan arsitektural yang sudah dibuat.',

      'Findability dan discoverability adalah dua konsep yang berbeda tapi saling berkaitan. Findability mengacu pada seberapa mudah pengguna menemukan sesuatu yang sudah mereka tahu ada. Discoverability mengacu pada seberapa mudah pengguna menemukan sesuatu yang tidak mereka tahu ada.',

      'Search adalah komponen penting dalam arsitektur informasi modern. Untuk situs dengan konten besar, navigasi hierarkis saja tidak cukup. Pengguna perlu bisa mencari langsung.',

      'Faceted search membawa konsep ini lebih jauh dengan memungkinkan pengguna memfilter hasil berdasarkan multiple criteria. E-commerce sites adalah contoh terbaik — filter by price, size, color, brand, dan lain-lain.',

      'Mobile-first information architecture memaksa kita berpikir lebih keras tentang prioritas. Layar kecil berarti kita tidak bisa menampilkan semua navigasi sekaligus. Progressive disclosure menjadi crucial.',

      'Hamburger menu adalah solusi yang kontroversial. Meski menghemat ruang, ia menyembunyikan navigasi di balik ikon yang tidak self-explanatory. A/B testing sering menunjukkan bahwa visible navigation memiliki engagement lebih tinggi.',

      'Dalam konteks magazine atau publikasi, arsitektur informasi harus mempertimbangkan bagaimana pembaca menemukan dan menjelajahi konten. Homepage layout, kategori artikel, artikel terkait, tag system — semua berkontribusi pada discovery.',

      'Dengan teknologi modern seperti Pretext, kita bisa pre-render layout dengan akurat, memastikan bahwa transisi antar halaman smooth tanpa layout shift. Ini berkontribusi pada perceived performance dan overall UX yang lebih baik.',
    ]
  },

  'pretext-zero-reflow': {
    title: 'Pretext: Zero Reflow Typography',
    subtitle: 'Kalkulasi layout teks tanpa menyentuh DOM',
    author: 'Tim Pretext',
    date: '28 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=600&fit=crop',
    floatImage: {
      src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=400&fit=crop',
      alt: 'Code editor dengan TypeScript',
      width: 280,
      height: 350,
      side: 'right'
    },
    leadParagraph: `Dalam pengembangan web modern, performa adalah segalanya. Setiap milidetik counts. Dan salah satu operasi paling mahal yang bisa dilakukan browser adalah layout reflow — proses menghitung ulang posisi dan dimensi elemen di halaman.

Pretext adalah library JavaScript yang mengubah paradigma ini. Alih-alih mengandalkan browser untuk mengukur teks melalui DOM, Pretext melakukan kalkulasi secara matematis menggunakan Canvas API. Hasilnya? Zero reflow untuk operasi tipografi.`,
    blockquote: {
      quote: 'Kode terbaik adalah kode yang tidak perlu dijalankan. Reflow terbaik adalah reflow yang tidak terjadi.',
      attribution: 'Anonymous'
    },
    paragraphs: [
      'Browser melakukan banyak hal di balik layar ketika me-render halaman. HTML parsing, CSS matching, layout calculation, painting, compositing — setiap tahap memiliki cost tersendiri.',

      'Layout (atau reflow) adalah salah satu tahap paling expensive. Ketika kita mengubah style yang mempengaruhi geometry (width, height, position, margin, padding, dll), browser harus menghitung ulang layout seluruh subtree yang terpengaruh.',

      'getBoundingClientRect() adalah API yang sering digunakan untuk mengukur elemen. Tapi setiap pemanggilan memaksa browser melakukan synchronous layout, blocking main thread.',

      'Layout thrashing terjadi ketika kita membaca dan menulis DOM secara bergantian dalam loop. Read-write-read-write... setiap siklus memaksa reflow. Ini adalah anti-pattern yang harus dihindari.',

      'Pretext mengambil pendekatan berbeda. Menggunakan Canvas 2D API (specifically context.measureText()), library ini bisa menghitung dimensi teks tanpa membutuhkan elemen DOM sama sekali.',

      'Canvas measureText() adalah operasi yang relatif murah karena tidak melibatkan layout engine browser. Ia hanya melakukan font metrics calculation — operasi matematis yang jauh lebih sederhana.',

      'Dengan Pretext, kita bisa pre-calculate height setiap paragraf sebelum rendering. Ini berarti placeholder dengan exact height bisa dibuat, menghilangkan layout shift sepenuhnya.',

      'Virtual scrolling menjadi trivial dengan Pretext. Karena kita sudah tahu height semua item, kita bisa render hanya yang visible di viewport dan mengganti sisanya dengan placeholder.',

      'prepare() adalah fungsi utama Pretext. Ia menerima text dan font string, kemudian mengembalikan prepared object yang bisa digunakan untuk kalkulasi layout berulang kali dengan parameter berbeda.',

      'layout() menerima prepared text, container width, dan line height. Ia mengembalikan total height dan line count — informasi yang cukup untuk pre-sizing container.',

      'walkLineRanges() adalah API untuk traversing baris demi baris. Berguna untuk implementasi seperti shrink-wrap bubble atau text flow di sekitar gambar.',

      'layoutNextLine() memberikan kontrol penuh untuk layout baris per baris dengan width yang berbeda. Ini adalah API untuk implementasi magazine-style layout yang kompleks.',

      'Cache management penting untuk performa. Pretext menyimpan hasil kalkulasi font metrics internal. clearCache() harus dipanggil saat navigasi untuk menghindari memory leak.',

      'Benchmark menunjukkan perbedaan dramatis. Untuk 100 paragraf, Pretext membutuhkan 1-5ms. Pendekatan DOM-based dengan getBoundingClientRect bisa memakan 50-200ms — improvement 20-40x.',
    ]
  },

  'warna-dan-emosi': {
    title: 'Warna dan Emosi',
    subtitle: 'Psikologi warna dalam desain editorial',
    author: 'Ratna Dewi',
    date: '27 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=1200&h=600&fit=crop',
    leadParagraph: `Warna bukan sekadar estetika. Ia adalah bahasa emosi. Dalam desain editorial, pemilihan warna dapat mempengaruhi mood pembaca, menyampaikan tone konten, dan bahkan mempengaruhi waktu yang dihabiskan di halaman.

Psikologi warna telah dipelajari secara ekstensif, dan meskipun reaksi terhadap warna bisa dipengaruhi faktor kultural, ada beberapa pola universal yang dapat kita manfaatkan.`,
    blockquote: {
      quote: 'Warna adalah keyboard, mata adalah palu, jiwa adalah piano dengan banyak senar.',
      attribution: 'Wassily Kandinsky'
    },
    paragraphs: [
      'Merah adalah warna yang paling intens secara emosional. Ia dikaitkan dengan energi, passion, danger, dan urgency. Dalam editorial, merah sering digunakan untuk highlight, alert, atau call-to-action yang mendesak.',

      'Biru menyampaikan trust, stability, dan professionalisme. Tidak heran banyak bank, perusahaan teknologi, dan institusi menggunakan biru sebagai warna utama mereka.',

      'Hijau adalah warna nature, growth, dan harmony. Dalam konteks editorial, hijau bisa menyampaikan keberlanjutan, kesehatan, atau persetujuan (green light).',

      'Kuning adalah warna yang paling attention-grabbing. Ia menyampaikan optimisme dan kegembiraan, tapi juga bisa overwhelming jika digunakan berlebihan.',

      'Hitam menyampaikan sophistication, elegance, dan authority. Dalam tipografi, hitam adalah pilihan default untuk body text karena memberikan contrast terbaik dengan background putih.',

      'Putih adalah warna kebersihan, simplicity, dan space. Whitespace dalam desain editorial sama pentingnya dengan konten itu sendiri — ia memberikan breathing room.',

      'Warm colors (merah, oranye, kuning) cenderung maju secara visual dan menciptakan sense of urgency atau excitement. Cool colors (biru, hijau, ungu) mundur dan menciptakan calm.',

      'Contrast adalah pertimbangan crucial dalam aksesibilitas. WCAG merekomendasikan contrast ratio minimal 4.5:1 untuk normal text dan 3:1 untuk large text.',

      'Color palette magazine harus konsisten tapi tidak monoton. Biasanya ada primary color untuk branding, secondary untuk accent, dan neutral tones untuk body content.',

      'Dark mode menjadi semakin populer. Desainer harus mempertimbangkan bagaimana color palette bekerja dalam kedua mode — light dan dark.',

      'Dalam Pretext Magazine ini, kita menggunakan palette high-contrast editorial: ink #0A0A0A di atas paper #F5F2ED, dengan accent merah bata #C8370A yang memberikan punch visual.',
    ]
  },

  'masonry-layout-elegan': {
    title: 'Masonry Layout yang Elegan',
    subtitle: 'Grid dinamis tanpa CSS columns — pendekatan berbasis kalkulasi',
    author: 'Budi Santoso',
    date: '26 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    leadParagraph: `Masonry layout — yang dinamai dari teknik penyusunan batu bata — adalah pattern visual yang populer untuk menampilkan item dengan height berbeda-beda. Pinterest mempopulerkan pattern ini, dan sejak itu ia menjadi pilihan standar untuk gallery dan card-based interfaces.

Implementasi masonry di web telah berevolusi dari CSS columns, ke JavaScript libraries, hingga proposal CSS Grid masonry yang masih dalam development.`,
    blockquote: {
      quote: 'Simplicity is the ultimate sophistication.',
      attribution: 'Leonardo da Vinci'
    },
    paragraphs: [
      'CSS columns adalah pendekatan pertama untuk masonry-like layout. Ia mudah diimplementasi — cukup columns: 3 dan browser mengurus sisanya. Tapi ada masalah: content mengalir vertikal dulu baru horizontal.',

      'Untuk card-based content, urutan horizontal lebih natural. Item 1, 2, 3 seharusnya di row pertama, bukan item 1 di column pertama, item 2 di column kedua, dan seterusnya.',

      'JavaScript masonry libraries seperti Masonry.js, Isotope, dan Packery menyelesaikan masalah ini. Tapi mereka melakukan banyak DOM measurement — getBoundingClientRect untuk setiap item.',

      'Dengan Pretext, kita bisa pre-calculate height setiap card tanpa menyentuh DOM. prepare() text content, layout() dengan card width, dan kita mendapat height yang akurat.',

      'Algoritma masonry yang efficient adalah greedy approach: untuk setiap item baru, tempatkan di column dengan total height terpendek. Ini menghasilkan distribusi visual yang balanced.',

      'Position: absolute adalah implementasi choice kita. Setiap card diposisikan dengan top dan left yang sudah dihitung. Tidak ada reliance pada CSS layout yang bisa menyebabkan reflow.',

      'ResizeObserver memungkinkan kita me-recalculate layout saat container width berubah. Karena kalkulasi Pretext sangat cepat (sub-millisecond per item), resize handling menjadi smooth.',

      'Column count responsiveness bisa dihitung dari container width. Single column untuk mobile (< 480px), dual column untuk tablet (480-768px), triple column untuk desktop.',

      'Gap dan padding harus diperhitungkan dalam kalkulasi width. Available width = container width - (gap × (columns - 1)). Card width = available width / columns.',

      'Image aspect ratio harus diketahui atau estimated untuk kalkulasi akurat. Kita bisa menggunakan fixed aspect ratio (seperti 16:10) atau read dari image metadata.',

      'Staggered animation untuk entrance effect membuat layout lebih engaging. Setiap card di-animate dengan delay berbeda, menciptakan cascade effect yang pleasing.',

      'Performance monitoring menunjukkan improvement signifikan vs DOM-based approach. Untuk 6 cards, Pretext memakan < 2ms, sementara getBoundingClientRect approach bisa 10-20ms.',
    ]
  },

  'membaca-layar-kecil': {
    title: 'Membaca di Layar Kecil',
    subtitle: 'UX mobile reading yang sering terabaikan',
    author: 'Dewi Lestari',
    date: '25 Maret 2026',
    heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=600&fit=crop',
    leadParagraph: `Lebih dari 60% traffic web global berasal dari perangkat mobile. Tapi pengalaman membaca konten panjang di smartphone sering terabaikan. Layar kecil, scrolling yang endless, distraction notifications — semua ini membuat reading experience di mobile menjadi challenging.

Bagaimana kita bisa membuat artikel panjang tetap nyaman dibaca di layar 6 inch?`,
    blockquote: {
      quote: 'Mobile is not a small screen experience. It is a different experience.',
      attribution: 'Luke Wroblewski'
    },
    paragraphs: [
      'Font size adalah pertimbangan pertama. Yang terlihat cukup besar di desktop bisa terlalu kecil di mobile. Minimum 16px untuk body text, lebih baik 18px atau bahkan 20px.',

      'Line length harus diperhatikan. Pada desktop, 72 karakter per baris adalah optimal. Pada mobile dengan lebar 320-414px, kita mungkin mendapat 45-55 karakter — masih acceptable.',

      'Touch targets untuk links dan buttons harus minimal 44x44px (Apple) atau 48x48dp (Google). Links dalam paragraph yang terlalu berdekatan akan menyebabkan mis-taps.',

      'Scroll progress indicator sangat membantu untuk konten panjang. Pembaca ingin tahu seberapa jauh mereka sudah membaca dan berapa banyak yang tersisa.',

      'Estimasi waktu baca ("5 menit baca") membantu pembaca decide apakah mereka punya waktu untuk artikel ini sekarang atau harus di-bookmark untuk nanti.',

      'Sticky header yang mengambil terlalu banyak ruang adalah masalah umum. Pada layar kecil, setiap piksel berharga. Header harus minimal atau hide-on-scroll.',

      'Images harus responsive. Full-width images dengan lazy loading adalah pattern yang baik. Pastikan aspect ratio terjaga untuk menghindari layout shift.',

      'Pull quotes dan callouts harus readable tanpa horizontal scroll. Pada desktop mereka bisa wide, tapi pada mobile harus menyesuaikan container width.',

      'Reader mode yang disediakan browser (Safari Reader, Chrome Simplified View) adalah benchmark. Jika konten kita tidak lebih readable dari reader mode, ada yang salah.',

      'Offline reading capability via Service Worker sangat dihargai mobile users. Mereka mungkin mulai membaca di WiFi dan ingin melanjutkan di subway tanpa signal.',

      'Performance lebih critical di mobile. Device memiliki less CPU, less memory, dan koneksi yang lebih lambat. Pretext membantu dengan mengurangi JavaScript computation yang heavy.',

      'Battery consumption juga pertimbangan. Fewer reflows = less CPU = longer battery life. Users might not notice directly, but they appreciate a device that stays cool.',
    ]
  },
}

export function getArticleSlugs(): string[] {
  return Object.keys(articlesData)
}

export function getArticle(slug: string): ArticleData | undefined {
  return articlesData[slug]
}
