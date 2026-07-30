"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Memory } from "@/lib/game-data";

type Props = {
  memory: Memory | null;
  onClose: () => void;
};

export default function MemoryModal({ memory, onClose }: Props) {
  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 flex items-center justify-center bg-duskDeep/80 px-4"
        >
          <motion.div
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 260 }}
            className="w-full max-w-sm rounded-2xl bg-parchment p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-4 overflow-hidden rounded-lg border-4 border-rose/50 bg-ink/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={memory.photo}
                alt={memory.title}
                className="pixel-photo h-48 w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <p className="mb-2 font-pixel text-xs uppercase tracking-wider text-rose">
              {memory.title}
            </p>
            <p className="mb-6 font-body text-base leading-relaxed text-ink">
              {memory.caption}
            </p>
            <button
              onClick={onClose}
              className="w-full rounded-lg bg-gold px-4 py-3 font-pixel text-xs text-ink transition hover:bg-gold/90"
            >
              Lanjut →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
