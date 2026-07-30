"use client";

import { motion } from "framer-motion";

type Props = {
  onRestart: () => void;
};

export default function WinScreen({ onRestart }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-duskDeep px-4 text-center"
    >
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="font-pixel text-lg text-gold sm:text-2xl mt-4"
      >
        KITA BERHASIL!
      </motion.p>
      
      <div className="relative w-full max-w-lg aspect-video overflow-hidden rounded-xl bg-ink/30 border-4 border-rose/50 shadow-2xl flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full bg-black"
        >
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            src="/video/final.mp4"
            autoPlay
            controls
            playsInline
            className="w-full h-full object-contain"
            onError={(e) => {
              // Jika video belum ada, tampilkan pesan default
              const target = e.currentTarget;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                const fallback = document.createElement("p");
                fallback.className = "text-white font-body p-4 flex h-full items-center justify-center";
                fallback.innerText = "Video memori akan diputar di sini (masukkan file video ke /public/video/final.mp4)";
                parent.appendChild(fallback);
              }
            }}
          />
        </motion.div>
      </div>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        onClick={onRestart}
        className="mt-2 rounded-lg border border-parchment/40 px-5 py-3 font-pixel text-xs text-parchment underline decoration-rose/60 underline-offset-4 transition hover:text-gold"
      >
        Main lagi dari awal
      </motion.button>
    </motion.div>
  );
}
