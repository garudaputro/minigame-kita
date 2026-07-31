"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   DATA HADIAH
   Tablet         :  7%
   Cincin Emas Semar :  7%
   Baju/Tas/Sepatu/Hijab : 17% each = 68%
   Sandal         : 18%
   Total = 7 + 7 + 68 + 18 = 100 ✓
──────────────────────────────────────────*/
export type Prize = {
  id: string;
  label: string;
  emoji: string;
  rate: number;
  color: string;
  textColor: string;
};

export const PRIZES: Prize[] = [
  { id: "tablet",  label: "Tablet",             emoji: "📱", rate:  7, color: "#2A7AE4", textColor: "#FBF1E4" },
  { id: "cincin",  label: "Cincin Emas\nSemar", emoji: "💍", rate:  7, color: "#F4C463", textColor: "#1B1026" },
  { id: "baju",    label: "Baju",               emoji: "👗", rate: 17, color: "#E8768C", textColor: "#FBF1E4" },
  { id: "tas",     label: "Tas",                emoji: "👜", rate: 17, color: "#B85C72", textColor: "#FBF1E4" },
  { id: "sepatu",  label: "Sepatu",             emoji: "👠", rate: 17, color: "#5C8DA6", textColor: "#FBF1E4" },
  { id: "hijab",   label: "Hijab",              emoji: "🧕", rate: 17, color: "#82405E", textColor: "#FBF1E4" },
  { id: "sandal",  label: "Sandal",             emoji: "👡", rate: 18, color: "#4B2955", textColor: "#FBF1E4" },
];

function pickPrize(): Prize {
  const rand = Math.random() * 100;
  let cumulative = 0;
  for (const p of PRIZES) {
    cumulative += p.rate;
    if (rand < cumulative) return p;
  }
  return PRIZES[PRIZES.length - 1];
}

/* ─────────────────────────────────────────
   GAMBAR RODA
──────────────────────────────────────────*/
function drawWheel(canvas: HTMLCanvasElement, rotationRad: number, prizes: Prize[]) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const size  = canvas.width;
  const cx    = size / 2;
  const cy    = size / 2;
  const r     = size / 2 - 6;
  const slice = (2 * Math.PI) / prizes.length;

  ctx.clearRect(0, 0, size, size);

  prizes.forEach((prize, i) => {
    const startAngle = rotationRad + i * slice;
    const endAngle   = startAngle + slice;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = prize.color;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + slice / 2);

    // emoji — posisi dekat tepi
    ctx.font = `${Math.max(16, size * 0.08)}px sans-serif`;
    ctx.textAlign    = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(prize.emoji, r * 0.76, 0);

    // label — posisi di dalam, lebih ke tengah
    ctx.fillStyle = prize.textColor;
    ctx.font      = `bold ${Math.max(9, size * 0.045)}px monospace`;
    ctx.textAlign = "center";
    const lines  = prize.label.split("\n");
    const lineH  = Math.max(11, size * 0.052);
    const startY = lines.length > 1 ? -lineH * 0.55 : 0;
    lines.forEach((line, li) => {
      ctx.fillText(line, r * 0.34, startY + li * lineH);
    });

    ctx.restore();
  });

  // lingkaran tengah
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.085, 0, 2 * Math.PI);
  ctx.fillStyle   = "#FBF1E4";
  ctx.fill();
  ctx.strokeStyle = "#B85C72";
  ctx.lineWidth   = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.03, 0, 2 * Math.PI);
  ctx.fillStyle = "#E8768C";
  ctx.fill();
}

/* ─────────────────────────────────────────
   CONFETTI
──────────────────────────────────────────*/
type Particle = {
  x: number; y: number;
  vx: number; vy: number;
  rotation: number; rotSpeed: number;
  color: string;
  w: number; h: number;
  life: number;            // 0–1, berkurang seiring waktu
};

const CONFETTI_COLORS = [
  "#F4C463", "#E8768C", "#FBF1E4", "#B85C72",
  "#5C8DA6", "#82405E", "#FCE09D", "#FFFFFF",
];

export function spawnConfetti(container: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  container.appendChild(canvas);

  const ctx    = canvas.getContext("2d")!;
  const count  = 120;
  const cx     = canvas.width / 2;

  const particles: Particle[] = Array.from({ length: count }, () => ({
    x:        cx + (Math.random() - 0.5) * 80,
    y:        canvas.height * 0.45,
    vx:       (Math.random() - 0.5) * 14,
    vy:       -(8 + Math.random() * 10),
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.25,
    color:    CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    w:        6 + Math.random() * 8,
    h:        10 + Math.random() * 6,
    life:     1,
  }));

  let raf = 0;

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.x        += p.vx;
      p.y        += p.vy;
      p.vy       += 0.45;           // gravitasi
      p.vx       *= 0.98;           // hambatan udara
      p.rotation += p.rotSpeed;
      p.life     -= 0.012;

      if (p.life <= 0) continue;
      alive = true;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (alive) {
      raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      canvas.remove();
    }
  }

  raf = requestAnimationFrame(frame);
}

export const SPIN_STORAGE_KEY = "kisah_arcade_spin_used";

/* ─────────────────────────────────────────
   KOMPONEN
──────────────────────────────────────────*/
type Props = { onClose: () => void };

export default function SpinWheel({ onClose }: Props) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const wrapRef    = useRef<HTMLDivElement>(null);
  const rootRef    = useRef<HTMLDivElement>(null);
  const rotRef     = useRef(0);
  const rafRef     = useRef<number>(0);

  // cek apakah sudah pernah spin sebelumnya dari localStorage
  const alreadySpun = typeof window !== "undefined"
    ? localStorage.getItem(SPIN_STORAGE_KEY) === "1"
    : false;

  const [spinning,    setSpinning]    = useState(false);
  const [result,      setResult]      = useState<Prize | null>(null);
  const [hasSpun,     setHasSpun]     = useState(alreadySpun);
  const [canvasSize,  setCanvasSize]  = useState(280);

  // Responsive canvas size via ResizeObserver
  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 280;
      setCanvasSize(Math.min(Math.floor(w), 300));
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  // Redraw on size change
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    c.width  = canvasSize;
    c.height = canvasSize;
    drawWheel(c, rotRef.current, PRIZES);
  }, [canvasSize]);

  const spin = useCallback(() => {
    if (spinning || hasSpun) return;

    const prize      = pickPrize();
    const slice      = (2 * Math.PI) / PRIZES.length;
    const prizeIndex = PRIZES.indexOf(prize);
    const segCenter  = prizeIndex * slice + slice / 2;
    const fullSpins  = (5 + Math.floor(Math.random() * 4)) * 2 * Math.PI;
    const targetRot  =
      rotRef.current -
      (rotRef.current % (2 * Math.PI)) +
      fullSpins +
      (-Math.PI / 2 - segCenter + 2 * Math.PI * 10);

    const duration  = 4200 + Math.random() * 800;
    const startTime = performance.now();
    const startRot  = rotRef.current;

    setSpinning(true);

    function animate(now: number) {
      const elapsed = now - startTime;
      const t       = Math.min(elapsed / duration, 1);
      const ease    = 1 - Math.pow(1 - t, 3);
      rotRef.current = startRot + (targetRot - startRot) * ease;

      if (canvasRef.current) drawWheel(canvasRef.current, rotRef.current, PRIZES);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        setHasSpun(true);
        setResult(prize);
        // simpan ke localStorage supaya tidak bisa spin ulang
        localStorage.setItem(SPIN_STORAGE_KEY, "1");
        // 🎉 tembakkan confetti
        if (rootRef.current) spawnConfetti(rootRef.current);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [spinning, hasSpun]);

  return (
    <motion.div
      ref={rootRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="absolute inset-0 z-20 flex flex-col items-center bg-duskDeep overflow-y-auto"
    >
      <div className="flex flex-col items-center w-full max-w-sm px-5 py-5 gap-4">

        {/* Judul */}
        <motion.p
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="font-pixel text-sm text-gold sm:text-lg text-center pt-1"
        >
          🎡 SPIN THE WHEEL
        </motion.p>

        {/* Syarat */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18 }}
          className="w-full rounded-xl border border-parchment/20 bg-ink/40 px-4 py-3 text-left"
        >
         
          <p className="font-body text-xs text-parchment/80 leading-relaxed">
            
            🎯 Inget ya yung kamu cuma punya <span className="text-rose font-bold">1×</span> kesempatan, good luck 😋
          </p>
        </motion.div>

        {/* Roda */}
        <div ref={wrapRef} className="relative w-full flex items-center justify-center pt-4">
          {/* pointer segitiga emas */}
          <div
            className="absolute z-10"
            style={{
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft:  `${Math.max(10, canvasSize * 0.046)}px solid transparent`,
              borderRight: `${Math.max(10, canvasSize * 0.046)}px solid transparent`,
              borderTop:   `${Math.max(16, canvasSize * 0.076)}px solid #F4C463`,
              filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.7))",
            }}
          />
          <canvas
            ref={canvasRef}
            width={canvasSize}
            height={canvasSize}
            className="rounded-full block"
            style={{
              border: "4px solid #B85C72",
              boxShadow: "0 0 0 3px #FBF1E4, 0 0 0 6px #B85C72, 0 8px 28px rgba(0,0,0,0.5)",
            }}
          />
        </div>

     

        {/* Tombol PUTAR / sudah dipakai */}
        <AnimatePresence mode="wait">
          {!hasSpun && (
            <motion.button
              key="spin-btn"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 18 }}
              onClick={spin}
              disabled={spinning}
              className="relative w-full overflow-hidden rounded-xl bg-rose py-4 font-pixel text-sm text-parchment shadow-lg transition disabled:opacity-60 active:scale-95"
            >
              {spinning ? (
                <span className="animate-pulse">Sedang berputar...</span>
              ) : (
                <>
                  <motion.span
                    className="pointer-events-none absolute inset-0 -skew-x-12 bg-white/15"
                    animate={{ x: ["-130%", "230%"] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut", repeatDelay: 0.7 }}
                  />
                  ✨ PUTAR SEKARANG!
                </>
              )}
            </motion.button>
          )}
          {hasSpun && !result && (
            <motion.div
              key="already-spun"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full rounded-xl border-2 border-parchment/20 bg-ink/30 px-5 py-4 text-center"
            >
              <p className="font-pixel text-xs text-parchment/50">🔒 Kesempatan spin sudah digunakan</p>
              <p className="mt-1 font-body text-[11px] text-parchment/30">
                1 akun hanya boleh spin 1 kali
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Kartu hasil */}
        <AnimatePresence>
          {result && (
            <motion.div
              key="result-card"
              initial={{ scale: 0.72, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", damping: 13, stiffness: 160, delay: 0.1 }}
              className="w-full rounded-2xl border-4 px-5 py-5 text-center shadow-2xl"
              style={{ borderColor: result.color, background: result.color + "2A" }}
            >
              <motion.p
                className="text-5xl mb-2"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 10, stiffness: 200, delay: 0.25 }}
              >
                {result.emoji}
              </motion.p>
              <p className="font-pixel text-[10px] uppercase tracking-widest text-parchment/60 mb-1">
                Omo omoo ! Kamu dapet
              </p>
              <p
                className="font-pixel text-xl text-parchment"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
              >
                {result.label.replace("\n", " ")}
              </p>
              <p className="mt-3 font-body text-xs text-parchment/50 leading-relaxed">
                Di screenshot ya langsung ku checkout in 😊
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Kembali */}
        <button
          onClick={onClose}
          className="font-pixel text-[11px] text-parchment/40 underline underline-offset-4 decoration-rose/30 transition hover:text-parchment/70 active:scale-95 pb-3"
        >
          ← Kembali ke skor
        </button>
      </div>
    </motion.div>
  );
}
