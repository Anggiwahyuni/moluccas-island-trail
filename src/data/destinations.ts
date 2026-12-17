import dodola from "@/assets/dodola.jpg.asset.json";
import gamalama from "@/assets/gamalama.jpg.asset.json";
import maitara from "@/assets/maitara.jpg.asset.json";
import sulamadaha from "@/assets/sulamadaha.jpg.asset.json";
import tolire from "@/assets/tolire.jpg.asset.json";
import tolukko from "@/assets/tolukko.jpg.asset.json";
import type { Destination } from "@/types";

/** Data awal direktori. Dipakai saat render pertama dan untuk mengisi LocalStorage. */
export const seedDestinations: Destination[] = [
  {
    id: "dst-dodola",
    slug: "pulau-dodola",
    name: "Pulau Dodola",
    category: "Pulau",
    regency: "Kabupaten Pulau Morotai",
    location: "Morotai Selatan, Pulau Morotai",
    shortDescription:
      "Dua pulau kecil yang tersambung hamparan pasir putih saat air laut surut.",
    description:
      "Pulau Dodola terdiri dari Dodola Besar dan Dodola Kecil. Saat air laut surut, keduanya terhubung oleh hamparan pasir putih yang bisa dilalui dengan berjalan kaki. Air lautnya jernih dan tenang, cocok untuk berenang, snorkeling, atau sekadar bersantai menikmati suasana pulau.",
    highlights: [
      "Hamparan pasir putih penghubung dua pulau",
      "Air laut jernih bergradasi biru dan turquoise",
      "Suasana pulau yang tenang",
    ],
    activities: ["Berenang", "Snorkeling", "Fotografi", "Bersantai di pantai"],
    bestTime: "Datang saat air surut agar bisa berjalan di hamparan pasir penghubung.",
    access: "Ditempuh dengan perahu dari Daruba, ibu kota Pulau Morotai.",
    image: dodola.url,
    featured: true,
  },
  {
    id: "dst-tolire",
    slug: "danau-tolire",
    name: "Danau Tolire",
    category: "Danau",
    regency: "Kota Ternate",
    location: "Kaki Gunung Gamalama, Ternate",
    shortDescription:
      "Danau berair hijau di kaki Gunung Gamalama yang dikelilingi tebing dan legenda.",
    description:
      "Danau Tolire berada di kaki Gunung Gamalama dan terdiri dari Tolire Besar serta Tolire Kecil. Permukaan airnya yang hijau dikelilingi tebing curam dan pepohonan lebat. Danau ini juga lekat dengan cerita rakyat setempat yang masih dituturkan hingga kini.",
    highlights: [
      "Pemandangan danau dari tepi tebing",
      "Latar Gunung Gamalama",
      "Cerita rakyat yang hidup di masyarakat",
    ],
    activities: ["Menikmati pemandangan", "Fotografi", "Wisata cerita rakyat"],
    bestTime: "Pagi hari saat langit cerah dan puncak gunung terlihat jelas.",
    access: "Dapat dijangkau dengan kendaraan dari pusat Kota Ternate.",
    image: tolire.url,
    featured: true,
  },
  {
    id: "dst-tolukko",
    slug: "benteng-tolukko",
    name: "Benteng Tolukko",
    category: "Sejarah",
    regency: "Kota Ternate",
    location: "Ternate Utara, Kota Ternate",
    shortDescription:
      "Benteng peninggalan Portugis abad ke-16 dengan pemandangan laut dan pulau.",
    description:
      "Benteng Tolukko adalah benteng kecil peninggalan bangsa Portugis dari abad ke-16, masa ketika Ternate menjadi pusat perdagangan rempah dunia. Dari atas benteng, pengunjung dapat memandang laut lepas serta pulau-pulau di seberangnya.",
    highlights: [
      "Bangunan benteng batu yang terawat",
      "Jejak sejarah jalur rempah",
      "Pemandangan laut dari atas benteng",
    ],
    activities: ["Wisata sejarah", "Fotografi", "Menikmati pemandangan"],
    bestTime: "Sore hari saat cahaya matahari lebih lembut.",
    access: "Berada di dalam kota dan mudah dijangkau dengan kendaraan.",
    image: tolukko.url,
    featured: true,
  },
  {
    id: "dst-sulamadaha",
    slug: "pantai-sulamadaha",
    name: "Pantai Sulamadaha",
    category: "Pantai",
    regency: "Kota Ternate",
    location: "Sulamadaha, Kota Ternate",
    shortDescription:
      "Teluk kecil berair sangat jernih, hingga perahu tampak seperti melayang.",
    description:
      "Pantai Sulamadaha dikenal dengan teluk kecilnya yang tenang dan berair sangat jernih. Dasar laut terlihat jelas dari permukaan sehingga perahu tampak seperti melayang. Dari pantai ini, Pulau Hiri terlihat di seberang.",
    highlights: [
      "Teluk tenang berair jernih",
      "Pemandangan Pulau Hiri",
      "Cocok untuk snorkeling",
    ],
    activities: ["Snorkeling", "Berenang", "Naik perahu", "Wisata kuliner pantai"],
    bestTime: "Pagi hingga siang hari saat air paling jernih.",
    access: "Dapat dijangkau dengan kendaraan dari pusat Kota Ternate.",
    image: sulamadaha.url,
    featured: true,
  },
  {
    id: "dst-maitara",
    slug: "pulau-maitara",
    name: "Pulau Maitara",
    category: "Pulau",
    regency: "Kota Tidore Kepulauan",
    location: "Di antara Pulau Ternate dan Pulau Tidore",
    shortDescription:
      "Pulau kecil di antara Ternate dan Tidore yang pernah tampil di uang kertas Rp1.000.",
    description:
      "Pulau Maitara terletak di antara Pulau Ternate dan Pulau Tidore. Pemandangan Maitara bersama Tidore pernah diabadikan pada uang kertas pecahan Rp1.000. Pulau ini menawarkan pantai yang tenang dan panorama laut yang indah.",
    highlights: [
      "Panorama yang diabadikan pada uang kertas Rp1.000",
      "Pantai yang tenang",
      "Pemandangan Ternate dan Tidore",
    ],
    activities: ["Berenang", "Snorkeling", "Fotografi", "Keliling pulau"],
    bestTime: "Sore hari untuk menikmati cahaya keemasan di selat.",
    access: "Ditempuh dengan perahu dari Ternate atau Tidore.",
    image: maitara.url,
    featured: true,
  },
  {
    id: "dst-gamalama",
    slug: "gunung-gamalama",
    name: "Gunung Gamalama",
    category: "Gunung",
    regency: "Kota Ternate",
    location: "Pulau Ternate",
    shortDescription:
      "Gunung api yang menjadi ikon Pulau Ternate, dikelilingi kebun cengkih dan pala.",
    description:
      "Gunung Gamalama adalah gunung api yang membentuk Pulau Ternate. Lerengnya ditumbuhi kebun cengkih dan pala, rempah yang membuat Ternate dikenal dunia. Pendakian menuju puncak menyuguhkan pemandangan kota, laut, dan pulau-pulau di sekitarnya.",
    highlights: [
      "Ikon Pulau Ternate",
      "Kebun cengkih dan pala di lereng gunung",
      "Pemandangan kota dan laut dari ketinggian",
    ],
    activities: ["Pendakian", "Wisata kebun rempah", "Fotografi"],
    bestTime: "Musim kemarau, dengan memperhatikan informasi status gunung api.",
    access: "Jalur pendakian dimulai dari beberapa kelurahan di Kota Ternate.",
    image: gamalama.url,
    featured: true,
  },
];
