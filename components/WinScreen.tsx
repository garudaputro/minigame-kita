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
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-duskDeep px-6 text-center"
    >
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="font-pixel text-lg text-gold sm:text-2xl"
      >
        SELAMAT ULANG TAHUN
      </motion.p>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="max-w-md space-y-3 font-body text-base leading-relaxed text-parchment sm:text-lg"
      >
        <p>Kita udah lewatin banyak kenangan bareng hari ini.</p>
        <p>
          (Ganti paragraf ini dengan surat cinta singkatmu — ini bagian
          paling penting dari semua ini.)
        </p>
        <p className="text-rose">Aku sayang kamu, hari ini dan seterusnya.</p>
      </motion.div>
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        onClick={onRestart}
        className="rounded-lg border border-parchment/40 px-5 py-3 font-pixel text-xs text-parchment underline decoration-rose/60 underline-offset-4 transition hover:text-gold"
      >
        Main lagi dari awal
      </motion.button>
    </motion.div>
  );
}
