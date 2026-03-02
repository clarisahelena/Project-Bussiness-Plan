const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxH65rghHZU6QZDxN1OypTmU1h4woNkEGkriD6nB_YVsiObYJMx4G8N_7F9GYCqmAeJMQ/exec";

//
// DATA PRODUK
// Tambah / ubah produk di sini
//

const products = [
  {
    id: 1,
    name: "NASI MERAH",
    desc: "Nasi merah organik kaya serat dengan bumbu tradisional. Sehat dan mengenyangkan!",
    price: 15000,
    emoji: "🍚",
    colorClass: "nasi-merah",
    featured: true,
    variants: ["Ayam Suwir", "Tongkol Suwir", "Telur Balado", "Telur Dadar"],
  },
  {
    id: 2,
    name: "NASI KUNING",
    desc: "Nasi kuning gurih dengan santan dan rempah pilihan. Favorit sejak dulu!",
    price: 15000,
    emoji: "🍛",
    colorClass: "nasi-kuning",
    featured: true,
    variants: ["Ayam Suwir", "Tongkol Suwir", "Telur Balado", "Telur Dadar"],
  },
  {
    id: 3,
    name: "NASI IJO",
    desc: "Nasi hijau alami dari daun suji dan pandan. Unik dan lezat!",
    price: 15000,
    emoji: "🥗",
    colorClass: "nasi-ijo",
    featured: true,
    variants: ["Ayam Suwir", "Tongkol Suwir", "Telur Balado", "Telur Dadar"],
  },
];
