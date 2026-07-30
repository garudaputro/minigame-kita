export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 450;
export const GROUND_Y = 380; // permukaan tanah (atas)
export const LEVEL_WIDTH = 5200;
export const GOAL_X = 5000;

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
  { x: 3600, y: GROUND_Y, width: 900, height: 70 },
  { x: 4500, y: GROUND_Y, width: 900, height: 70 },

  // platform melayang — jalur lompatan menuju tiap kenangan (total 6 kenangan)
  { x: 320, y: 300, width: 120, height: 20 },
  { x: 560, y: 250, width: 110, height: 20 }, // 1. Pertemuan (x=590)

  { x: 950, y: 300, width: 120, height: 20 },
  { x: 1180, y: 240, width: 110, height: 20 },
  { x: 1420, y: 300, width: 120, height: 20 }, // 2. Kencan Pertama (x=1440)

  { x: 1850, y: 300, width: 120, height: 20 },
  { x: 2080, y: 230, width: 110, height: 20 },
  { x: 2320, y: 290, width: 120, height: 20 }, // 3. Lamaran (x=2340)

  { x: 2760, y: 300, width: 120, height: 20 },
  { x: 3000, y: 240, width: 110, height: 20 },
  { x: 3220, y: 300, width: 130, height: 20 }, // 4. Pernikahan (x=3240)

  { x: 3660, y: 300, width: 120, height: 20 },
  { x: 3900, y: 240, width: 110, height: 20 },
  { x: 4120, y: 300, width: 130, height: 20 }, // 5. Momen Membahagiakan (x=4140)

  { x: 4500, y: 300, width: 120, height: 20 },
  { x: 4680, y: 240, width: 110, height: 20 }, // 6. Momen Menyedihkan (x=4700)
];

/**
 * Setiap kenangan = satu foto + judul + cerita singkat.
 */
export const memories: Memory[] = [
  {
    id: "pertemuan",
    x: 590,
    y: 200,
    size: 44,
    photo: "/photos/pertemuan.jpg",
    title: "Awal Mula Kisah Kita",
    caption: "Aku ngak tau kenapa ya dari dulu itu foto kita selalu berdekatan, apakah ini sudah pertanda ? hoho",
  },
  {
    id: "kencan-pertama",
    x: 1440,
    y: 250,
    size: 44,
    photo: "/photos/kencan-pertama.jpg",
    title: "Ciee Pertama Kencan wkwk",
    caption: "ternyata bener kan ?! hahahah, ngak kaget sih kalau kita pacaran, orang dari dulu foto kita selalu berdekatan.",
  },
  {
    id: "lamaran",
    x: 2340,
    y: 240,
    size: 44,
    photo: "/photos/lamaran.jpg",
    title: "I've Keep My Promise",
    caption: "Dan akhirnya terbukti kan kalau aku beneran ngak main-main? hehe, solo player menemui keluarga besar mu dan meminta izin restu",
  },
  {
    id: "pernikahan",
    x: 3240,
    y: 250,
    size: 44,
    photo: "/photos/pernikahan.jpg",
    title: "And Finally",
    caption: "Atas seizin Allah dan ridho orang tua, aku resmi menjadikan mu istriku",
  },
  {
    id: "momen-bahagia",
    x: 4140,
    y: 250,
    size: 44,
    photo: "/photos/momen-bahagia.jpg",
    title: "Hi Our litte Baby",
    caption: "Tidak ada yang paling membahagiakan selain kehadiran malaikat kecil kita Keifano Byantara Aniko",
  },
  {
    id: "momen-sedih",
    x: 4700,
    y: 190,
    size: 44,
    photo: "/photos/momen-sedih.jpg",
    title: "Saat Sedih-Sedih nya kita",
    caption: "Ingat ngak ya kamu saat buah hati kita bolak balik rumah sakit ? sedih banget kan :( apalagi saat dokter bilang anak kita BB nya kurang dan harus minum susu yang bagi kita harga nya tidak murah, lalu kamu bilang ' kita ngak ada uang buat beli susunya ', tau ga gimana sedih nya aku:( tapi berkat doa kamu kita bisa melalui nya bersama",
  },
];

/**
 * Foto-foto untuk carousel di babak akhir (Win Screen).
 */
export const finalCarousel = [
  {
    id: "final-1",
    photo: "/photos/pertemuan.jpg",
    text: "Dari pertemuan awal...",
  },
  {
    id: "final-2",
    photo: "/photos/pernikahan.jpg",
    text: "Hingga menjadi keluarga...",
  },
  {
    id: "final-3",
    photo: "/photos/momen-bahagia.jpg",
    text: "Dan kehadiran jagoan kecil kita...",
  },
  {
    id: "final-4",
    photo: "/photos/momen-sedih.jpg",
    text: "Kita sudah melewati badai bersama.",
  },
];

/**
 * Pesan yang melayang seperti awan bertuliskan kata-kata.
 * Bebas ditambah/dikurangi/diganti isinya.
 */
export const skyTexts: SkyText[] = [
  { x: 150, y: 70, text: "ayo kita mulai perjalanan kita, sayang", parallax: 0.35 },
  { x: 780, y: 100, text: "Masih ingat ini?", parallax: 0.3 },
  { x: 1650, y: 60, text: "Aku selalu bersyukur ada kamu", parallax: 0.4 },
  { x: 2650, y: 90, text: "Kita udah lewatin banyak hal", parallax: 0.3 },
  { x: 3700, y: 65, text: "Terima kasih sudah jadi rumah", parallax: 0.35 },
  { x: 4500, y: 85, text: "Sedikit lagi, sayang...", parallax: 0.3 },
];

export const PLAYER_START = { x: 60, y: GROUND_Y - 48 };
