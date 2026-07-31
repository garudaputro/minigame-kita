"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { memories } from "@/lib/game-data";
import SpinWheel, { SPIN_STORAGE_KEY, spawnConfetti } from "@/components/SpinWheel";

/* ──────────────────────────────────────────────────────────
   🎬 GANTI URL DI BAWAH INI dengan link YouTube video kamu
   Format: https://www.youtube.com/watch?v=VIDEO_ID
   Contoh: https://www.youtube.com/watch?v=dQw4w9WgXcQ
────────────────────────────────────────────────────────── */
const YOUTUBE_URL = "https://www.youtube.com/watch?v=qC_MJO0thEo";

/** Ubah URL biasa YouTube ke URL embed dengan autoplay + mute */
function toEmbedUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // format: https://www.youtube.com/watch?v=ID
    const videoId =
      parsed.searchParams.get("v") ||
      // format: https://youtu.be/ID
      (parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : null);

    if (!videoId) return "";
    // autoplay=1, mute=1 (wajib agar browser tidak blokir autoplay)
    // rel=0 → tidak tampil video rekomendasi orang lain di akhir
    // modestbranding=1 → sembunyikan logo YouTube besar
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`;
  } catch {
    return "";
  }
}

const EMBED_URL = toEmbedUrl(YOUTUBE_URL);

type Props = {
  onRestart: () => void;
  memoriesCollected: number;
  enemiesDefeated: number;
};

export default function WinScreen({ onRestart, memoriesCollected, enemiesDefeated }: Props) {
  const totalMemories = memories.length;
  const totalEnemies = 10;
  const isPerfect = memoriesCollected === totalMemories;
  // Syarat buka hadiah spesial (video): semua kenangan + min 1 kura-kura
  const canOpenVideo = memoriesCollected === totalMemories && enemiesDefeated >= 1;
  // Syarat spin: semua kenangan + minimal 3 kura-kura dikalahkan
  const canSpin = isPerfect && enemiesDefeated >= 3;

  const [videoOpen, setVideoOpen] = useState(false);
  const [spinOpen, setSpinOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // cek localStorage — apakah sudah pernah spin
  const spinAlreadyUsed =
    typeof window !== "undefined"
      ? localStorage.getItem(SPIN_STORAGE_KEY) === "1"
      : false;

  // tembakkan confetti saat layar menang pertama kali muncul
  useEffect(() => {
    if (rootRef.current) spawnConfetti(rootRef.current);
  }, []);

  return (
    <div className="fixed inset-0 z-40" ref={rootRef}>

      {/* ══════════════════════════════════════
          LAYAR VIDEO FULL
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            key="video-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black"
            style={{
              boxShadow:
                "inset 0 0 0 6px #E8768C, inset 0 0 0 10px #FBF1E4, inset 0 0 0 14px #E8768C",
            }}
          >
            {EMBED_URL ? (
              <iframe
                src={EMBED_URL}
                title="Hadiah Spesial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                style={{ border: "none", display: "block" }}
              />
            ) : (
              <p className="text-white text-sm text-center px-8">
                Ganti <code className="bg-white/10 px-1 rounded">YOUTUBE_URL</code> di{" "}
                <code className="bg-white/10 px-1 rounded">WinScreen.tsx</code> dengan link YouTube video kamu.
              </p>
            )}
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-rose/80 font-pixel text-xs text-parchment shadow-lg transition hover:bg-rose active:scale-95"
              aria-label="Tutup video"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════
          LAYAR SPIN WHEEL
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {spinOpen && (
          <SpinWheel key="spin-screen" onClose={() => setSpinOpen(false)} />
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════
          LAYAR SKOR
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {!videoOpen && !spinOpen && (
          <motion.div
            key="score-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-duskDeep px-4 text-center overflow-y-auto py-6"
          >
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-pixel text-lg text-gold sm:text-2xl"
            >
              🎉 KITA BERHASIL! 🎉
            </motion.p>

            {/* ── PAPAN SKOR ── */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="w-full max-w-sm rounded-2xl border-4 border-rose/60 bg-ink/50 px-6 py-5 shadow-xl"
            >
              <p className="mb-4 font-pixel text-xs uppercase tracking-widest text-gold">
                — Hasil Perjalanan —
              </p>

              {/* Kenangan */}
              <div className="mb-3 flex items-center justify-between">
                <span className="font-body text-sm text-parchment/80">📸 Kenangan dikumpulkan</span>
                <span className="font-pixel text-sm text-rose">
                  {memoriesCollected}
                  <span className="text-parchment/50"> / {totalMemories}</span>
                </span>
              </div>
              <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-parchment/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(memoriesCollected / totalMemories) * 100}%` }}
                  transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-rose"
                />
              </div>

              {/* Kura-kura */}
              <div className="mb-3 flex items-center justify-between">
                <span className="font-body text-sm text-parchment/80">🐢 Kura-kura dikalahkan</span>
                <span className="font-pixel text-sm text-gold">
                  {enemiesDefeated}
                  <span className="text-parchment/50"> / {totalEnemies}</span>
                </span>
              </div>
              <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-parchment/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(enemiesDefeated / totalEnemies) * 100}%` }}
                  transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gold"
                />
              </div>

              {/* Total skor */}
              <div className="mt-4 border-t border-parchment/20 pt-4">
                <p className="font-pixel text-xs text-parchment/60 uppercase tracking-widest mb-1">
                  Total Skor
                </p>
                <motion.p
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.5, type: "spring" }}
                  className="font-pixel text-3xl text-gold"
                >
                  {memoriesCollected * 100 + enemiesDefeated * 50}
                </motion.p>

                {isPerfect && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                    className="mt-2 font-pixel text-xs text-rose animate-pulse"
                  >
                    ★ SEMUA KENANGAN TERKUMPUL! ★
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* ── TOMBOL HADIAH (perfect only) ── */}
            {isPerfect && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.5 }}
                className="flex flex-col items-center gap-3 w-full max-w-xs"
              >
                {/* Buka video — syarat: 6 kenangan + min 1 kura-kura */}
                {canOpenVideo ? (
                  <button
                    onClick={() => setVideoOpen(true)}
                    className="relative w-full overflow-hidden rounded-xl border-2 border-rose bg-rose/20 px-6 py-4 font-pixel text-sm text-parchment shadow-lg transition active:scale-95 hover:bg-rose/30"
                  >
                    <motion.span
                      className="pointer-events-none absolute inset-0 -skew-x-12 bg-white/10"
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", repeatDelay: 1 }}
                    />
                    🎬 Buka Hadiah Spesial
                  </button>
                ) : (
                  <div className="w-full rounded-xl border-2 border-parchment/20 bg-ink/30 px-6 py-4 text-center">
                    <p className="font-pixel text-xs text-parchment/40">🔒 Hadiah Spesial</p>
                    <p className="mt-1 font-body text-[11px] text-parchment/30">
                      Kumpulkan 6 kenangan &amp; kalahkan 1 kura-kura
                    </p>
                  </div>
                )}

                {/* Spin wheel */}
                {spinAlreadyUsed ? (
                  /* sudah pernah spin — tampilkan lock permanen */
                  <div className="w-full rounded-xl border-2 border-parchment/20 bg-ink/30 px-6 py-4 text-center">
                    <p className="font-pixel text-xs text-parchment/40">
                      🔒 Spin The Wheel
                    </p>
                    <p className="mt-1 font-body text-[11px] text-parchment/30">
                      Ups, udah pernah spin gak bisa lagi, 1x kesempatan aja yung 😋
                    </p>
                  </div>
                ) : canSpin ? (
                  <button
                    onClick={() => setSpinOpen(true)}
                    className="relative w-full overflow-hidden rounded-xl border-2 border-gold bg-gold/20 px-6 py-4 font-pixel text-sm text-parchment shadow-lg transition active:scale-95 hover:bg-gold/30"
                  >
                    <motion.span
                      className="pointer-events-none absolute inset-0 -skew-x-12 bg-white/10"
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1.2 }}
                    />
                    🎡 Spin The Wheel — 1x Kesempatan!
                  </button>
                ) : (
                  /* syarat belum terpenuhi */
                  <div className="w-full rounded-xl border-2 border-parchment/20 bg-ink/30 px-6 py-4 text-center">
                    <p className="font-pixel text-xs text-parchment/40">
                      🔒 Spin The Wheel
                    </p>
                    <p className="mt-1 font-body text-[11px] text-parchment/30">
                      Kalahkan minimal 3 kura-kura untuk membuka
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* ── VIDEO / info jika belum perfect ── */}
            {!isPerfect && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="w-full max-w-xs rounded-xl border-2 border-parchment/20 bg-ink/30 px-6 py-4 text-center"
              >
                <p className="font-pixel text-xs text-parchment/40">🔒 Hadiah Spesial & Spin Wheel</p>
                <p className="mt-1 font-body text-[11px] text-parchment/30 leading-relaxed">
                 Eleeh, ayo yung kumpulkan semua 6 kotak kenangan buat membuka hadiah
                </p>
              </motion.div>
            )}

            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              onClick={onRestart}
              className="rounded-lg border border-parchment/40 px-6 py-3 font-pixel text-xs text-parchment underline decoration-rose/60 underline-offset-4 transition hover:text-gold active:scale-95"
            >
              Main lagi yuk
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
