export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 450;
export const GROUND_Y = 380; // permukaan tanah (atas)
export const LEVEL_WIDTH = 3600;
export const GOAL_X = 3400;

export type Platform = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Memory = {
  id: string;
  x: number;
  y: number;
  size: number;
  /** nama file foto di /public/photos/ */
  photo: string;
  title: string;
  caption: string;
};

export type SkyText = {
  x: number;
  y: number;
  text: string;
  /** 0 - 1, makin kecil makin jauh/lambat geraknya (efek parallax) */
  parallax: number;
};

/**
 * GROUND selalu menyambung (tidak ada jurang) supaya tidak ada "kalah/jatuh".
 * Tambahkan platform melayang di sini untuk membuat rute lompatan.
 */
export const platforms: Platform[] = [
  // tanah utama, dipecah beberapa segmen panjang (tetap menyambung rapat)
  { x: 0, y: GROUND_Y, width: 900, height: 70 },
  { x: 900, y: GROUND_Y, width: 900, height: 70 },
  { x: 1800, y: GROUND_Y, width: 900, height: 70 },
  { x: 2700, y: GROUND_Y, width: 900, height: 70 },

  // platform melayang — jalur lompatan menuju tiap kenangan
  { x: 320, y: 300, width: 120, height: 20 },
  { x: 560, y: 250, width: 110, height: 20 },

  { x: 950, y: 300, width: 120, height: 20 },
  { x: 1180, y: 240, width: 110, height: 20 },
  { x: 1420, y: 300, width: 120, height: 20 },

  { x: 1850, y: 300, width: 120, height: 20 },
  { x: 2080, y: 230, width: 110, height: 20 },
  { x: 2320, y: 290, width: 120, height: 20 },

  { x: 2760, y: 300, width: 120, height: 20 },
  { x: 3000, y: 240, width: 110, height: 20 },
  { x: 3220, y: 300, width: 130, height: 20 },
];

/**
 * Setiap kenangan = satu foto + judul + cerita singkat.
 * GANTI photo, title, dan caption dengan kenangan asli kalian.
 * Posisi (x,y) sudah disesuaikan supaya berada tepat di atas platform melayang.
 */
export const memories: Memory[] = [
  {
    id: "pertemuan",
    x: 590,
    y: 200,
    size: 44,
    photo: "/photos/pertemuan.jpg",
    title: "Awal Mula",
    caption: "Waktu pertama kita ketemu... (ganti dengan cerita kalian)",
  },
  {
    id: "kencan-pertama",
    x: 1210,
    y: 190,
    size: 44,
    photo: "/photos/kencan-pertama.jpg",
    title: "Kencan Pertama",
    caption: "Aku masih ingat deg-degannya... (ganti dengan cerita kalian)",
  },
  {
    id: "momen-berat",
    x: 2110,
    y: 180,
    size: 44,
    photo: "/photos/momen-berat.jpg",
    title: "Melewati Masa Sulit",
    caption: "Kita selalu cari jalan buat tetap bareng... (ganti ceritanya)",
  },
  {
    id: "lamaran",
    x: 3030,
    y: 190,
    size: 44,
    photo: "/photos/lamaran.jpg",
    title: "Momen Aku Melamarmu",
    caption: "Hari itu aku tanya pertanyaan paling penting... (ganti ceritanya)",
  },
];

/**
 * Pesan yang melayang seperti awan bertuliskan kata-kata.
 * Bebas ditambah/dikurangi/diganti isinya.
 */
export const skyTexts: SkyText[] = [
  { x: 150, y: 70, text: "Selamat ulang tahun, sayang", parallax: 0.35 },
  { x: 780, y: 100, text: "Masih ingat ini?", parallax: 0.3 },
  { x: 1350, y: 60, text: "Aku selalu bersyukur ada kamu", parallax: 0.4 },
  { x: 1950, y: 90, text: "Kita udah lewatin banyak hal", parallax: 0.3 },
  { x: 2500, y: 65, text: "Terima kasih sudah jadi rumah", parallax: 0.35 },
  { x: 3100, y: 85, text: "Sedikit lagi, sayang...", parallax: 0.3 },
];

export const PLAYER_START = { x: 60, y: GROUND_Y - 48 };
