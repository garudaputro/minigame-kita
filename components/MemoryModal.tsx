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
          className="fixed inset-0 z-30 flex items-center justify-center bg-duskDeep/90 px-4 py-6"
        >
          <motion.div
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 260 }}
            className="flex w-[92vw] max-w-md flex-col rounded-2xl bg-parchment shadow-2xl overflow-hidden"
          >
            {/* ===== BINGKAI FOTO ===== */}
            {/* Border luar dekoratif */}
            <div className="relative p-3 bg-rose/20">
              {/* Bingkai dalam bergaya pixel */}
              <div
                className="relative w-full overflow-hidden"
                style={{
                  /* Tinggi responsif: lebih besar di mobile agar gambar jelas */
                  height: "clamp(220px, 56vw, 340px)",
                  border: "4px solid #B85C72",
                  boxShadow: "0 0 0 3px #FBF1E4, 0 0 0 6px #B85C72, 0 0 0 9px #FBF1E4",
                  borderRadius: "4px",
                  background: "#1B1026",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={memory.photo}
                  alt={memory.title}
                  className="w-full h-full"
                  style={{ objectFit: "cover", display: "block" }}
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    el.style.display = "none";
                    const parent = el.parentElement;
                    if (parent) {
                      parent.style.background = "#2A2438";
                      const txt = document.createElement("p");
                      txt.style.cssText =
                        "color:#FBF1E4;font-size:13px;text-align:center;padding:12px;position:absolute;inset:0;display:flex;align-items:center;justify-content:center;";
                      txt.textContent = "📷 Foto kenangan";
                      parent.appendChild(txt);
                    }
                  }}
                />

                {/* Sudut bingkai dekoratif */}
                {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map(
                  (pos, i) => (
                    <span
                      key={i}
                      className={`absolute ${pos} w-5 h-5 bg-gold/80`}
                      style={{ clipPath: "polygon(0 0,100% 0,0 100%)" ,
                        transform: i === 1 ? "scaleX(-1)" : i === 2 ? "scaleY(-1)" : i === 3 ? "scale(-1)" : "none"
                      }}
                    />
                  )
                )}
              </div>
            </div>

            {/* ===== TEKS ===== */}
            <div className="px-5 pt-4 pb-5">
              <p className="mb-2 font-pixel text-xs uppercase tracking-widest text-rose sm:text-sm">
                {memory.title}
              </p>
              <p className="mb-5 font-body text-sm leading-relaxed text-ink/90 sm:text-base">
                {memory.caption}
              </p>
              <button
                onClick={onClose}
                className="w-full rounded-lg bg-rose px-4 py-3 font-pixel text-xs text-parchment transition hover:bg-rose/90 active:scale-95 sm:text-sm"
              >
                Lanjut Perjalanan ▶
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
