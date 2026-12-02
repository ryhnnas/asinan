import logoImg from '../assets/logo-asinan-buah-mantap.jpg';
import cupPedasSunlight from '../assets/cup-kuah-pedas-mix.jpg';
import cupPedasKelengkeng from '../assets/cup-kuah-pedas-kelengkeng.jpg';
import cupPedasIce from '../assets/cup-kuah-pedas-dingin.jpg';
import cupKiamboyMangga from '../assets/cup-kuah-kiamboy-mangga.jpg';
import cupKiamboyLineup from '../assets/cup-paket-varian.jpg';
import bowlKiamboyMix from '../assets/bowl-kuah-kiamboy-mix.jpg';
import bowlManggaKiamboy from '../assets/bowl-mangga-kiamboy.jpg';
import boxSharingSalakKelengkeng from '../assets/box-sharing-salak-kelengkeng.jpg';
import testiCollage from '../assets/testi-kumpulan-pelanggan.jpg';
import testiPrepEvent from '../assets/testi-persiapan-acara.jpg';
import testiIbuSaras from '../assets/testi-ibu-saras.jpg';
import heroAsinan from '../assets/hero-asinan-buah.jpg';
import craftFruits from '../assets/bahan-buah-segar.jpg';
import eventSpread from '../assets/sajian-acara-asinan.jpg';
import sertifikatHalal from '../assets/sertifikat-halal.jpg';

export const HALAL_CERTIFICATE = {
  image: sertifikatHalal,
  number: 'ID19410026643910825',
  issuedDate: '27 Agustus 2025',
  productType: 'Buah dan sayur dengan pengolahan dan penambahan bahan tambahan pangan',
  issuer: 'Badan Penyelenggara Jaminan Produk Halal (BPJPH) RI',
  region: 'Mentok, Bangka Barat, Kepulauan Bangka Belitung',
};

export const EDITORIAL_MEDIA = {
  heroAsinan,
  craftFruits,
  eventSpread,
  cupPedasSunlight,
  bowlManggaKiamboy,
  cupPedasIce,
};

export const BRAND = {
  name: 'Asinan Buah Mantap',
  subBrand: 'by Salty Sours',
  fullTitle: 'ASINAN BUAH MANTAP by Salty Sours',
  whatsappDisplay: '+62 822-8119-0443',
  whatsappNumber: '6282281190443',
  instagramHandle: '@asinan_buahmantap',
  instagramUrl: 'https://instagram.com/asinan_buahmantap',
  tiktokHandle: '@saltysours_official',
  tiktokUrl: 'https://www.tiktok.com/@saltysours_official',
  logo: logoImg,
};

export function createWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ABOUT_COPY = {
  eyebrow: 'About Asinan Buah Mantap',
  headline: 'Setiap Cup Memiliki Cerita, Setiap Rasa Punya Keistimewaan.',
  paragraphs: [
    'Selamat datang di Asinan Buah Mantap, sebuah brand kuliner yang hadir dengan menghadirkan kesegaran buah-buahan pilihan dalam perpaduan cita rasa asinan yang khas dan menggugah selera.',
    'Berawal dari kecintaan terhadap kuliner segar dan keinginan untuk menghadirkan pengalaman menikmati asinan buah yang berbeda, Asinan Buah Mantap tumbuh dengan membawa resep racikan khas yang menjadi identitas tersendiri.',
    'Kami percaya bahwa setiap produk bukan sekadar makanan, tetapi juga tentang kualitas, rasa, kreativitas, dan kepuasan pelanggan.',
    'Dengan mengutamakan bahan baku pilihan, cita rasa yang konsisten, serta inovasi produk, kami terus berkomitmen untuk berkembang dan memperkenalkan Asinan Buah Mantap kepada lebih banyak masyarakat.',
  ],
  quote:
    'Bagi kami, setiap cup memiliki cerita, setiap rasa memiliki keistimewaan, dan setiap pelanggan adalah bagian dari perjalanan kami.',
  signature: 'ASINAN BUAH MANTAP by Salty Sours',
};

export const BRAND_PILLARS = [
  {
    id: 'bahan',
    number: '01',
    title: 'Buah Segar Pilihan',
    description:
      'Dipilih dan dipotong segar dengan ketebalan pas agar tekstur buah tetap renyah dan juicy di setiap gigitan.',
    accent: '#EE6200',
  },
  {
    id: 'racikan',
    number: '02',
    title: 'Resep Racikan Khas',
    description:
      'Racikan kuah khas Salty Sours dengan keseimbangan rasa asam, manis, asin, dan segar yang langsung dikenali.',
    accent: '#FF9A00',
  },
  {
    id: 'konsisten',
    number: '03',
    title: 'Kualitas Konsisten',
    description:
      'Diolah secara higienis dan dikemas rapat (sealed cup & box) agar cita rasa selalu konsisten dari hari ke hari.',
    accent: '#FBA17E',
  },
  {
    id: 'inovasi',
    number: '04',
    title: 'Inovasi & Kepuasan',
    description:
      'Hadir dalam beragam kombinasi buah dan ukuran kemasan — dari sajian personal hingga pesanan acara spesial.',
    accent: '#EE6200',
  },
];

export const MARQUEE_ITEMS = [
  'BERSERTIFIKAT HALAL',
  'KESEGARAN BUAH PILIHAN',
  'KUAH PEDAS SEGAR',
  'KUAH KIAMBOY KHAS',
  'MANGGA RENYAH',
  'KELENGKENG JUICY',
  'SALAK & JAMBU CITRA',
  'ANGGUR SEGAR',
  'BY SALTY SOURS',
  'READY HARIAN & ACARA',
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'semua', label: 'Semua Menu' },
  { id: 'pedas', label: 'Kuah Pedas Segar' },
  { id: 'kiamboy', label: 'Kuah Kiamboy & Jeruk' },
  { id: 'kemasan', label: 'Sharing Box & Acara' },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'cup-pedas-kelengkeng',
    title: 'Asinan Kelengkeng — Kuah Pedas',
    category: 'pedas',
    badge: 'Best Seller',
    kuahType: 'Kuah Asinan Pedas',
    packaging: 'Signature Sealed Cup',
    image: cupPedasKelengkeng,
    fruits: ['Kelengkeng Kupas', 'Racikan Cabai Segar'],
    description:
      'Menu paling favorit! Penuh kelengkeng segar tanpa biji yang direndam kuah asinan oranye cerah. Perpaduan manis alami kelengkeng dan pedas-asamnya langsung bikin melek.',
    tasteTags: ['Manis Juicy', 'Pedas Segar', 'Melimpah'],
    featured: true,
  },
  {
    id: 'bowl-mangga-kiamboy',
    title: 'Asinan Mangga & Kiamboy Bowl',
    category: 'kiamboy',
    badge: 'Favorit Segar',
    kuahType: 'Kuah Kiamboy Khas',
    packaging: 'Round Bowl',
    image: bowlManggaKiamboy,
    fruits: ['Mangga Pilihan', 'Kiamboy', 'Kelengkeng', 'Cabai Segar'],
    description:
      'Irisan mangga tipis renyah berpadu aroma khas kiamboy dan kelengkeng manis dalam kuah asam-manis bening yang ringan namun kaya rasa.',
    tasteTags: ['Aroma Kiamboy', 'Renyah', 'Segar Pol'],
    featured: true,
  },
  {
    id: 'cup-pedas-mix',
    title: 'Asinan Mix Buah — Kuah Pedas Segar',
    category: 'pedas',
    badge: 'Signature Mix',
    kuahType: 'Kuah Asinan Pedas',
    packaging: 'Signature Sealed Cup',
    image: cupPedasSunlight,
    fruits: ['Jambu Citra', 'Mangga', 'Salak', 'Kelengkeng'],
    description:
      'Perpaduan aneka buah segar bertekstur renyah dengan siraman kuah asinan merah-oranye khas Salty Sours. Segar, pedas pas, dan bikin ketagihan di cuaca terik.',
    tasteTags: ['Asam Segar', 'Pedas Nagih', 'Manis Pas'],
    featured: false,
  },
  {
    id: 'box-sharing-salak',
    title: 'Sharing Box Salak & Kelengkeng',
    category: 'kemasan',
    badge: 'Sharing Pack',
    kuahType: 'Kuah Asinan Pedas',
    packaging: 'Sharing Box',
    image: boxSharingSalakKelengkeng,
    fruits: ['Salak Renyah', 'Kelengkeng Segar', 'Kuah Cabai Khas'],
    description:
      'Kemasan kotak lebar penuh potongan salak krispi dan kelengkeng segar — cocok untuk kumpul keluarga, cemilan kantor, atau hantaran spesial.',
    tasteTags: ['Porsi Ramai', 'Krispi & Juicy', 'Praktis'],
    featured: true,
  },
  {
    id: 'cup-pedas-ice',
    title: 'Chilled Cup Experience',
    category: 'pedas',
    badge: 'Extra Dingin',
    kuahType: 'Kuah Asinan Pedas',
    packaging: 'Sealed Anti-Tumpah',
    image: cupPedasIce,
    fruits: ['Buah Mix Segar', 'Kuah Racikan Khas'],
    description:
      'Dikemas dengan seal rapat anti tumpah sehingga aman didinginkan dalam es maupun dikirim kurir. Sensasi dinginnya membuat kuah asinan makin mantap.',
    tasteTags: ['Super Dingin', 'Anti Tumpah', 'Higienis'],
    featured: false,
  },
  {
    id: 'cup-kiamboy-mangga',
    title: 'Asinan Mix Buah — Kuah Kiamboy Cup',
    category: 'kiamboy',
    badge: 'Ringan & Segar',
    kuahType: 'Kuah Kiamboy & Jeruk',
    packaging: 'Signature Sealed Cup',
    image: cupKiamboyMangga,
    fruits: ['Mangga', 'Anggur', 'Kelengkeng'],
    description:
      'Porsi cup praktis berisi potongan mangga, anggur, dan kelengkeng dalam kuah kiamboy-jeruk segar. Pilihan tepat bagi yang menyukai rasa asam-manis ramah di lidah.',
    tasteTags: ['Asam Manis', 'Ramah Pedas', 'Grab & Go'],
    featured: false,
  },
  {
    id: 'bowl-kiamboy-mix',
    title: 'Asinan Buah Mix — Round Bowl',
    category: 'kiamboy',
    badge: 'Porsi Puas',
    kuahType: 'Kuah Kiamboy & Jeruk',
    packaging: 'Round Bowl',
    image: bowlKiamboyMix,
    fruits: ['Mangga', 'Anggur Merah', 'Kelengkeng'],
    description:
      'Mangkuk bulat berkapasitas lebih besar dengan limpahan potongan buah segar pilihan untuk memuaskan dahaga di siang hari yang terik.',
    tasteTags: ['Porsi Besar', 'Full Buah', 'Menyegarkan'],
    featured: false,
  },
  {
    id: 'event-catering-pack',
    title: 'Pesanan Acara, Arisan & Gathering',
    category: 'kemasan',
    badge: 'Event Ready',
    kuahType: 'Mix Varian Kuah',
    packaging: 'Custom Cup & Bowl Order',
    image: cupKiamboyLineup,
    fruits: ['Buah Segar Harian', 'Custom Varian'],
    description:
      'Tersedia untuk pemesanan jumlah banyak — mulai dari arisan, pengajian, acara kantor, hingga jamuan tamu di cuaca panas agar suasana makin ceria.',
    tasteTags: ['Bisa Pre-Order', 'Fresh Prep', 'Delivery Ready'],
    featured: false,
  },
];

export const BROTH_PROFILES = [
  {
    id: 'pedas',
    name: 'Kuah Asinan Pedas Segar',
    subtitle: 'Signature Chili-Citrus Blend',
    color: '#EE6200',
    bgSoft: '#FFF0E5',
    badgeText: 'Ikonik Salty Sours',
    image: cupPedasIce,
    description:
      'Racikan cabai segar pilihan dengan perpaduan rasa asam yang khas, sentuhan manis, dan gurih seimbang. Berwarna oranye-merah alami yang langsung menggugah selera sejak pandangan pertama.',
    pairing: ['Kelengkeng', 'Salak', 'Jambu Citra', 'Anggur', 'Mangga'],
    servingTip: 'Simpan di kulkas minimal 1 jam sebelum disantap — sensasi dingin + pedas segarnya maksimal!',
    flavorNotes: [
      {
        title: 'Kesegaran Maksimal',
        detail: 'Langsung bikin melek, terutama saat disajikan dingin di cuaca terik.',
      },
      {
        title: 'Asam Khas Salty Sours',
        detail: 'Rasa asam alami yang autentik, segar, dan selalu bikin nagih.',
      },
      {
        title: 'Pedas Pas & Nagih',
        detail: 'Sentuhan cabai segar yang hangat nikmat tanpa menutupi rasa buah.',
      },
      {
        title: 'Manis-Gurih Seimbang',
        detail: 'Racikan takaran konsisten yang menyatu harmonis di setiap suapan.',
      },
    ],
  },
  {
    id: 'kiamboy',
    name: 'Kuah Kiamboy & Jeruk Segar',
    subtitle: 'Aromatic Sweet-Sour Elixir',
    color: '#FF9A00',
    bgSoft: '#FFF7E0',
    badgeText: 'Segar Tanpa Ribet',
    image: bowlManggaKiamboy,
    description:
      'Kuah bening kekuningan dengan cita rasa asam-manis khas kiamboy (plum) dan perasan jeruk segar. Ringan, harum, menyegarkan, dan cocok dinikmati semua kalangan.',
    pairing: ['Mangga Muda', 'Anggur', 'Kelengkeng', 'Jambu Citra', 'Salak'],
    servingTip: 'Tambahkan sedikit irisan cabai jika ingin sentuhan hangat lembut di tengah kesegaran kiamboy.',
    flavorNotes: [
      {
        title: 'Aroma Kiamboy Autentik',
        detail: 'Wangi plum kiamboy dan jeruk segar yang khas sejak tutup dibuka.',
      },
      {
        title: 'Asam Manis Lembut',
        detail: 'Rasa segar yang bersih, ringan, dan nyaman di tenggorokan.',
      },
      {
        title: 'Ramah Semua Kalangan',
        detail: 'Pilihan favorit bagi penikmat asinan segar tanpa pedas menyengat.',
      },
      {
        title: 'Tonjolkan Rasa Buah',
        detail: 'Kuah bening segar yang membiarkan manis renyah buah tetap menonjol.',
      },
    ],
  },
];

export const FRESH_FRUITS = [
  { name: 'Mangga Muda', note: 'Irisan tipis renyah', tone: '#FF9A00' },
  { name: 'Kelengkeng', note: 'Kupas bersih & juicy', tone: '#F7D794' },
  { name: 'Jambu Citra', note: 'Manis segar & kaya air', tone: '#FBA17E' },
  { name: 'Salak', note: 'Tekstur krispi nikmat', tone: '#EE6200' },
  { name: 'Anggur Segar', note: 'Manis & meletus di mulut', tone: '#FBA17E' },
  { name: 'Kiamboy', note: 'Aroma asam-manis khas', tone: '#EE6200' },
  { name: 'Jeruk Kunci', note: 'Wangi citrus menyegarkan', tone: '#F7D794' },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: cupPedasSunlight,
    caption: 'Signature Cup Kuah Pedas Segar di bawah cahaya pagi',
    tag: 'Signature Cup',
    span: 'col-span-2 row-span-1 sm:row-span-2',
  },
  {
    id: 'gal-2',
    src: bowlManggaKiamboy,
    caption: 'Mangga iris tipis dengan kiamboy & kelengkeng melimpah',
    tag: 'Round Bowl',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-3',
    src: cupPedasIce,
    caption: 'Disajikan dingin di antara es — kesegaran yang langsung terasa',
    tag: 'Chilled Fresh',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-4',
    src: boxSharingSalakKelengkeng,
    caption: 'Sharing Box salak & kelengkeng untuk dinikmati bersama',
    tag: 'Sharing Box',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-5',
    src: cupPedasKelengkeng,
    caption: 'Kelengkeng padat dalam siraman kuah asinan pedas oranye cerah',
    tag: 'Kelengkeng Pick',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-6',
    src: bowlKiamboyMix,
    caption: 'Round Bowl penuh potongan mangga, anggur, dan kelengkeng',
    tag: 'Kuah Kiamboy',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-7',
    src: cupKiamboyMangga,
    caption: 'Kemasan cup bertuliskan identitas resmi Asinan Buah Mantap',
    tag: 'Brand Packaging',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'gal-8',
    src: cupKiamboyLineup,
    caption: 'Deretan cup & bowl siap antar harian dan pesanan acara',
    tag: 'Ready Order',
    span: 'col-span-2 row-span-1',
  },
];

export const TESTIMONIALS = [
  {
    id: 'testi-1',
    author: 'Ibu Saras',
    context: 'Pesanan Acara & Jamuan Tamu',
    quote:
      'Kaaaak makasih yaaaa... semua bilang enak. Mendukung acara dan cuaca, jadi bikin mood para tamu di terik matahari happy. Terbantu sama asinannya.. makasih ya!',
    highlight: 'Bikin mood para tamu happy!',
    featured: true,
  },
  {
    id: 'testi-2',
    author: 'Pelanggan #TestiReal',
    context: 'Repeat Order',
    quote:
      'Alhamdulillah cucok di lidah. Irisannya tipis-tipis gitu bikin kerasukan sama buahnya.. Top lah pokoknya, asinannya recommended nih!',
    highlight: 'Irisan tipis & recommended',
    featured: false,
  },
  {
    id: 'testi-3',
    author: 'Pecinta Asinan Segar',
    context: 'Testimoni WhatsApp',
    quote:
      'Manis asemnya berasa, seger pas bener kek cuacanya. Kalau kata orang Mentok bedepor lah! Masyaallah endul sari, next order lagi nanti.',
    highlight: 'Manis asemnya pas banget!',
    featured: false,
  },
  {
    id: 'testi-4',
    author: 'Customer Setia',
    context: 'Order 2 Cup Langsung Habis',
    quote:
      'Mantullll.. kemarin 2 cup langsung habis! Asemnya khas banget, asem tapi nagih. Ini tuh seendul itu, gas jualan terus!',
    highlight: 'Asem khas yang bikin nagih',
    featured: false,
  },
];

export const REAL_TESTI_PROOFS = [
  {
    id: 'proof-1',
    src: testiCollage,
    title: 'Kumpulan Chat #TestiReal Pelanggan',
    subtitle: 'Ulasan asli dari pelanggan WhatsApp Asinan Buah Mantap',
  },
  {
    id: 'proof-2',
    src: testiPrepEvent,
    title: 'Persiapan Buah Segar & Testimoni Acara',
    subtitle: 'Potongan buah segar harian untuk pesanan acara Ibu Saras',
  },
  {
    id: 'proof-3',
    src: testiIbuSaras,
    title: 'Testimoni Langsung Pesanan Acara',
    subtitle: 'Menemani tamu di cuaca terik agar makin segar & bahagia',
  },
];
