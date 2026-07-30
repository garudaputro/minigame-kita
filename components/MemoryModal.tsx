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
            className="flex w-[90vw] max-w-lg max-h-[90vh] flex-col rounded-2xl bg-parchment p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex-1 min-h-[35vh] max-h-[45vh] overflow-hidden rounded-xl border-4 border-rose/50 bg-ink/10 relative flex items-center justify-center p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={memory.photo}
                alt={memory.title}
                className="absolute inset-0 h-full w-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            
            <div className="shrink-0 overflow-y-auto">
              <p className="mb-2 font-pixel text-sm uppercase tracking-wider text-rose sm:text-base">
                {memory.title}
              </p>
              <p className="mb-6 font-body text-base leading-relaxed text-ink/90 sm:text-lg">
                {memory.caption}
              </p>
              <button
                onClick={onClose}
                className="w-full rounded-lg bg-rose px-4 py-3 font-pixel text-sm text-parchment transition hover:bg-rose/90 sm:text-base"
              >
                Lanjut Perjalanan
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
