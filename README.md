# Petualangan Kenangan — Hadiah Ulang Tahun (Arcade Pixel Art)

Mini game platformer 2D bergaya pixel art (Next.js + TypeScript + Canvas +
Tailwind + Framer Motion), berisi foto & pesan kenangan kalian berdua.

## 1. Jalankan di komputer

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Gerak pakai panah kiri/kanan, lompat pakai
spasi/panah atas, atau pakai tombol on-screen di layar (juga bisa diklik
dengan mouse).

## 2. Isi dengan kenangan kalian

Edit file **`lib/game-data.ts`** — ini satu-satunya file yang perlu kamu ubah
untuk mengisi konten:

- **`memories`** — daftar foto kenangan yang bisa diambil di dalam game.
  Ganti `photo`, `title`, dan `caption` masing-masing. Posisi (`x`, `y`) sudah
  ditempatkan tepat di atas platform melayang — kalau kamu tambah/kurangi
  jumlah kenangan, sesuaikan juga jumlah `platforms` di atasnya.
- **`skyTexts`** — pesan yang melayang seperti awan di langit. Bebas ganti
  teksnya, tambah, atau kurangi.
- **`platforms`** — rute lompatan. Tanah (`ground`) sengaja dibuat
  menyambung terus supaya tidak ada "jatuh/kalah" — biar santai dimainkan.

## 3. Masukkan foto

Taruh semua foto di folder **`public/photos/`**, lalu di `game-data.ts` isi
`photo: "/photos/nama-file.jpg"`. Untuk hasil terbaik, gunakan foto persegi
(rasio 1:1) — game akan meng-crop otomatis kalau bukan persegi.

Kalau file foto belum ada/nama salah, game tetap jalan normal: bingkai kenangan
akan tampil dengan ikon hati sebagai gantinya, tidak akan error.

## 4. Ubah pesan penutup

Buka **`components/WinScreen.tsx`**, ganti paragraf surat cinta di dalamnya
dengan kata-katamu sendiri — ini bagian paling penting dari hadiahnya.

## 5. Deploy ke Vercel (gratis)

1. Push folder ini ke repo GitHub baru.
2. Buka https://vercel.com → sign in dengan akun GitHub.
3. "Add New Project" → pilih repo ini → biarkan pengaturan default (Next.js
   otomatis terdeteksi) → klik "Deploy".
4. Kamu akan dapat link seperti `https://petualangan-kenangan.vercel.app`
   yang bisa langsung dikirim ke istrimu.

## Struktur project

```
app/page.tsx          → halaman utama, mengatur state game
components/GameCanvas.tsx → mesin game: fisika, kamera, rendering canvas
components/Controller.tsx → tombol D-pad + lompat di layar
components/MemoryModal.tsx → popup saat foto kenangan diambil
components/WinScreen.tsx   → layar penutup di akhir permainan
lib/game-data.ts       → SEMUA konten yang perlu kamu edit
lib/draw-player.ts     → gambar karakter pixel & goal (tidak perlu diubah)
```

## Ide pengembangan lanjutan (opsional)

- Tambah musik latar 8-bit yang mulai setelah tombol "Mulai" ditekan.
- Tambah efek suara kecil (`Audio` API) saat mengambil foto kenangan.
- Ganti warna langit/tema di `tailwind.config.ts` dan `GameCanvas.tsx`
  (variabel `bands`) sesuai selera kalian.
- Tambah lebih banyak kenangan — cukup duplikasi satu entri di `memories`
  dan tambah platform baru di titik yang sesuai.
# minigame-kita
