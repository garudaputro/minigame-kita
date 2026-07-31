"use client";

import { useEffect, useRef } from "react";
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  GROUND_Y,
  LEVEL_WIDTH,
  GOAL_X,
  platforms,
  memories,
  skyTexts,
  PLAYER_START,
  Memory,
} from "@/lib/game-data";
import { drawPlayer, drawGoalHeart } from "@/lib/draw-player";

const GRAVITY = 0.65;
const JUMP_FORCE = -14;
const MOVE_SPEED = 4.5;
const PLAYER_W = 34;
const PLAYER_H = 46;



type Enemy = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  isDead: boolean;
  label: string;
};

type Props = {
  paused: boolean;
  collectedIds: Set<string>;
  onCollect: (memory: Memory) => void;
  onWin: (enemiesDefeated: number) => void;
  onGameOver?: () => void;
};

type Keys = { left: boolean; right: boolean; jump: boolean };

export default function GameCanvas({
  paused,
  collectedIds,
  onCollect,
  onWin,
  onGameOver,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef<Keys>({ left: false, right: false, jump: false });
  const hpRef = useRef(3);
  const invulnerableTimerRef = useRef(0);
  const enemiesDefeatedRef = useRef(0);
  const enemiesRef = useRef<Enemy[]>([
    { id: "e1", x: 600, y: GROUND_Y - 30, width: 30, height: 30, vx: -1.5, isDead: false, label: "Cobaan" },
    { id: "e2", x: 1200, y: GROUND_Y - 30, width: 30, height: 30, vx: 1.5, isDead: false, label: "Orang Toxic" },
    { id: "e3", x: 1800, y: GROUND_Y - 30, width: 30, height: 30, vx: -1.5, isDead: false, label: "Keraguan" },
    { id: "e4", x: 2600, y: GROUND_Y - 30, width: 30, height: 30, vx: 1.5, isDead: false, label: "Ego Sendiri" },
    { id: "e5", x: 3100, y: GROUND_Y - 30, width: 30, height: 30, vx: -1.5, isDead: false, label: "Insecure" },
    { id: "e6", x: 3700, y: GROUND_Y - 30, width: 30, height: 30, vx: 1.5, isDead: false, label: "Omongan Orang" },
    { id: "e7", x: 4200, y: GROUND_Y - 30, width: 30, height: 30, vx: -1.5, isDead: false, label: "Gengsi" },
    { id: "e8", x: 4700, y: GROUND_Y - 30, width: 30, height: 30, vx: 1.5, isDead: false, label: "Masa Lalu" },
    { id: "e9", x: 800, y: GROUND_Y - 30, width: 30, height: 30, vx: -1.5, isDead: false, label: "Kurang Tidur" },
    { id: "e10", x: 2200, y: GROUND_Y - 30, width: 30, height: 30, vx: 1.5, isDead: false, label: "Cicilan" },
  ]);
  const playerRef = useRef({
    x: PLAYER_START.x,
    y: PLAYER_START.y,
    vx: 0,
    vy: 0,
    onGround: false,
    facing: 1 as 1 | -1,
  });
  const photoImagesRef = useRef<Record<string, HTMLImageElement>>({});
  const pausedRef = useRef(paused);
  const collectedRef = useRef(collectedIds);
  const wonRef = useRef(false);
  const timeRef = useRef(0);
  const pixelFontRef = useRef<string>("monospace");

  pausedRef.current = paused;
  collectedRef.current = collectedIds;

  // preload foto kenangan (kalau gagal load, akan digambar sebagai bingkai kosong)
  useEffect(() => {
    memories.forEach((m) => {
      const img = new Image();
      img.src = m.photo;
      photoImagesRef.current[m.id] = img;
    });
  }, []);

  // kontrol keyboard
  useEffect(() => {
    function down(e: KeyboardEvent) {
      if (e.code === "ArrowLeft" || e.code === "KeyA") keysRef.current.left = true;
      if (e.code === "ArrowRight" || e.code === "KeyD") keysRef.current.right = true;
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        keysRef.current.jump = true;
        e.preventDefault();
      }
    }
    function up(e: KeyboardEvent) {
      if (e.code === "ArrowLeft" || e.code === "KeyA") keysRef.current.left = false;
      if (e.code === "ArrowRight" || e.code === "KeyD") keysRef.current.right = false;
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW")
        keysRef.current.jump = false;
    }
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  // expose setter kontrol untuk tombol on-screen (dipasang lewat window agar
  // Controller.tsx bisa memanggilnya tanpa prop-drilling ref)
  useEffect(() => {
    (window as any).__setGameKey = (key: keyof Keys, val: boolean) => {
      keysRef.current[key] = val;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Canvas tidak bisa membaca CSS variable secara langsung (var(--font-pixel)),
    // jadi kita resolve nilainya sekali di awal dari elemen root.
    const resolvedFont = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-pixel")
      .trim();
    pixelFontRef.current = resolvedFont ? `${resolvedFont}, monospace` : "monospace";

    let raf = 0;
    let jumpHeld = false;

    function step() {
      timeRef.current += 16;
      if (!pausedRef.current && !wonRef.current) {
        update();
      }
      render(ctx!);
      raf = requestAnimationFrame(step);
    }

    function update() {
      const p = playerRef.current;
      const keys = keysRef.current;

      if (invulnerableTimerRef.current > 0) {
        invulnerableTimerRef.current -= 16;
      }

      // Kontrol gerak (abaikan input jika baru saja kena damage / knockback)
      if (invulnerableTimerRef.current > 1300) {
        // sedang terpental, p.vx terbawa dari efek damage
      } else {
        if (keys.left) {
          p.vx = -MOVE_SPEED;
          p.facing = -1;
        } else if (keys.right) {
          p.vx = MOVE_SPEED;
          p.facing = 1;
        } else {
          p.vx = 0;
        }
      }

      if (keys.jump && p.onGround && !jumpHeld) {
        p.vy = JUMP_FORCE;
        p.onGround = false;
      }
      jumpHeld = keys.jump;

      p.vy += GRAVITY;
      if (p.vy > 20) p.vy = 20;

      // gerak horizontal + collision
      p.x += p.vx;
      p.x = Math.max(0, Math.min(LEVEL_WIDTH - PLAYER_W, p.x));
      for (const plat of platforms) {
        if (rectsOverlap(p.x, p.y, PLAYER_W, PLAYER_H, plat.x, plat.y, plat.width, plat.height)) {
          if (p.vx > 0) p.x = plat.x - PLAYER_W;
          else if (p.vx < 0) p.x = plat.x + plat.width;
        }
      }

      // gerak vertikal + collision
      p.y += p.vy;
      p.onGround = false;
      for (const plat of platforms) {
        if (rectsOverlap(p.x, p.y, PLAYER_W, PLAYER_H, plat.x, plat.y, plat.width, plat.height)) {
          if (p.vy > 0) {
            p.y = plat.y - PLAYER_H;
            p.vy = 0;
            p.onGround = true;
          } else if (p.vy < 0) {
            p.y = plat.y + plat.height;
            p.vy = 0;
          }
        }
      }
      if (p.y > CANVAS_HEIGHT + 100) {
        p.y = PLAYER_START.y;
        p.x = PLAYER_START.x;
        p.vy = 0;
        hpRef.current -= 1;
        if (hpRef.current <= 0) {
           if (onGameOver) onGameOver();
        }
      }

      // Update musuh (kura-kura)
      for (const e of enemiesRef.current) {
        if (e.isDead) continue;

        // Gerak horizontal
        e.x += e.vx;
        if (e.x <= 0 || e.x + e.width >= LEVEL_WIDTH) {
          e.vx = -e.vx;
          e.x += e.vx;
        }

        // Cek tabrakan dinding
        for (const plat of platforms) {
          if (rectsOverlap(e.x, e.y, e.width, e.height, plat.x, plat.y, plat.width, plat.height)) {
            e.vx = -e.vx;
            e.x += e.vx * 2;
            break;
          }
        }

        // Tabrakan dengan pemain
        if (rectsOverlap(p.x, p.y, PLAYER_W, PLAYER_H, e.x, e.y, e.width, e.height)) {
          // Jika jatuh dari atas (y pemain + height < y musuh + toleransi)
          if (p.vy > 0 && p.y + PLAYER_H - p.vy <= e.y + 10) {
            e.isDead = true;
            enemiesDefeatedRef.current += 1;
            p.vy = -10; // pantul ke atas
          } else if (invulnerableTimerRef.current <= 0) {
            // Pemain kena damage
            hpRef.current -= 1;
            invulnerableTimerRef.current = 1500;
            p.vy = -7; // knockback vertikal
            p.vx = p.x < e.x ? -6 : 6; // knockback horizontal

            if (hpRef.current <= 0) {
              if (onGameOver) onGameOver();
            }
          }
        }
      }

      // cek koleksi kenangan
      for (const m of memories) {
        if (collectedRef.current.has(m.id)) continue;
        if (
          rectsOverlap(
            p.x,
            p.y,
            PLAYER_W,
            PLAYER_H,
            m.x - m.size / 2,
            m.y - m.size / 2,
            m.size,
            m.size
          )
        ) {
          onCollect(m);
        }
      }

      // cek goal
      if (!wonRef.current && p.x + PLAYER_W >= GOAL_X) {
        wonRef.current = true;
        onWin(enemiesDefeatedRef.current);
      }
    }

    function render(ctx: CanvasRenderingContext2D) {
      const p = playerRef.current;
      const rawCamX = Math.max(
        0,
        Math.min(p.x - CANVAS_WIDTH / 2, LEVEL_WIDTH - CANVAS_WIDTH)
      );
      // Pembulatan untuk mencegah jittering
      const camX = Math.round(rawCamX);

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // langit senja bergaya band pixel-art (romantis)
      const bands = ["#2B1B3D", "#4B2955", "#82405E", "#B85C72", "#E8768C", "#F4C463", "#FCE09D"];
      const bandH = Math.ceil(CANVAS_HEIGHT / bands.length);
      bands.forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, i * bandH, CANVAS_WIDTH, bandH);
      });

      // Matahari terbenam pixel-art (parallax sangat jauh)
      ctx.fillStyle = "#FFEDCC";
      const sunX = CANVAS_WIDTH * 0.75 - camX * 0.05;
      const sunY = GROUND_Y - 80;
      const sunR = 40;
      for (let y = -sunR; y <= sunR; y += 4) {
        for (let x = -sunR; x <= sunR; x += 4) {
          if (x * x + y * y <= sunR * sunR) {
            ctx.fillRect(sunX + x, sunY + y, 4, 4);
          }
        }
      }

      // awan pixel-art romantis
      const cloudOffset = timeRef.current * 0.01;
      ctx.fillStyle = "rgba(255, 230, 230, 0.15)";
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 250 + cloudOffset) % (CANVAS_WIDTH + 400)) - 200;
        const cy = 40 + i * 40;
        ctx.fillRect(cx, cy, 120, 20);
        ctx.fillRect(cx + 20, cy - 15, 80, 15);
        ctx.fillRect(cx + 40, cy - 30, 50, 15);
      }

      // burung berterbangan (pixel-art, bergerak horizontal dan sayap mengepak)
      const birdOffset = timeRef.current * 0.03;
      for (let i = 0; i < 6; i++) {
        const bx = CANVAS_WIDTH - (((i * 150 + birdOffset) % (CANVAS_WIDTH + 200)) - 100); // terbang ke kiri
        const by = 60 + i * 30 + Math.sin(timeRef.current * 0.002 + i) * 15;
        drawBird(ctx, bx, by, timeRef.current, 2);
      }

      // bukit siluet jauh (parallax lambat)
      ctx.fillStyle = "#1B1026";
      const hillOffset = -camX * 0.15;
      for (let i = -1; i < 6; i++) {
        const hx = i * 260 + (hillOffset % 260);
        ctx.beginPath();
        ctx.moveTo(hx, GROUND_Y);
        ctx.lineTo(hx + 130, GROUND_Y - 90);
        ctx.lineTo(hx + 260, GROUND_Y);
        ctx.closePath();
        ctx.fill();
      }

      // teks melayang di langit (parallax)
      ctx.textAlign = "center";
      skyTexts.forEach((t) => {
        const sx = t.x - camX * t.parallax;
        if (sx < -300 || sx > CANVAS_WIDTH + 300) return;
        drawCloudBanner(ctx, sx, t.y, t.text, pixelFontRef.current);
      });

      // platform
      platforms.forEach((plat) => {
        const sx = plat.x - camX;
        if (sx + plat.width < 0 || sx > CANVAS_WIDTH) return;
        drawPixelPlatform(ctx, sx, plat.y, plat.width, plat.height);
      });

      // kenangan (bingkai foto)
      memories.forEach((m) => {
        if (collectedRef.current.has(m.id)) return;
        const sx = m.x - camX;
        if (sx < -60 || sx > CANVAS_WIDTH + 60) return;
        drawMemoryFrame(ctx, sx, m.y, m.size, photoImagesRef.current[m.id], timeRef.current, m.x);
      });

      // goal
      {
        const sx = GOAL_X - camX;
        if (sx > -60 && sx < CANVAS_WIDTH + 60) {
          drawGoalHeart(ctx, sx, GROUND_Y, timeRef.current);
        }
      }

      // musuh (kura-kura)
      enemiesRef.current.forEach((e) => {
        if (!e.isDead) {
          drawTurtle(ctx, Math.round(e.x - camX), Math.round(e.y), e.width, e.height, timeRef.current, e.vx, e.label, pixelFontRef.current);
        }
      });

      // player (dengan efek kedip saat kebal)
      const isBlinking = invulnerableTimerRef.current > 0 && Math.floor(timeRef.current / 150) % 2 === 0;
      if (!isBlinking) {
        drawPlayer(ctx, Math.round(p.x - camX), Math.round(p.y), PLAYER_W, PLAYER_H, {
          facing: p.facing,
          moving: p.vx !== 0,
          grounded: p.onGround,
          animTimer: timeRef.current,
        });
      }

      // UI HP
      drawHP(ctx, hpRef.current);
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onCollect, onWin]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      className="w-full h-auto touch-none rounded-lg border-4 border-ink/40 shadow-2xl"
      style={{
        aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`,
        /* Di mobile (layar sempit) biarkan canvas mengisi penuh lebar layar;
           di desktop dibatasi max 800px */
        maxWidth: "100%",
        display: "block",
      }}
    />
  );
}

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number
) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function drawPixelPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = "#5A3B52";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#7C5468";
  ctx.fillRect(x, y, w, 8);
  // garis bata sederhana
  ctx.strokeStyle = "rgba(0,0,0,0.2)";
  ctx.lineWidth = 1;
  for (let i = 0; i < w; i += 24) {
    ctx.beginPath();
    ctx.moveTo(x + i, y + 8);
    ctx.lineTo(x + i, y + h);
    ctx.stroke();
  }
}

function drawMemoryFrame(
  ctx: CanvasRenderingContext2D,
  x: number,      // posisi screen (untuk render)
  y: number,
  size: number,
  img: HTMLImageElement | undefined,
  timer: number,
  worldX: number  // posisi dunia (stabil) — seed untuk bob agar tidak jitter
) {
  // gunakan worldX sebagai seed supaya nilai sin tidak berubah saat kamera scroll
  const bob = Math.sin(timer * 0.003 + worldX * 0.01) * 5;
  const s = size;
  const left = x - s / 2;
  const top = y - s / 2 + bob;

  ctx.save();
  ctx.fillStyle = "#FBF1E4";
  ctx.fillRect(left - 4, top - 4, s + 8, s + 8);
  ctx.fillStyle = "#E8768C";
  ctx.fillRect(left - 4, top - 4, s + 8, 4);

  ctx.fillStyle = "#B85C72";
  ctx.fillRect(left, top, s, s);
  ctx.fillStyle = "#FBF1E4";
  ctx.font = "18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("❤", x, top + s / 2 + 6);
  ctx.restore();
}

function drawCloudBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  fontFamily: string
) {
  ctx.save();
  ctx.font = `13px ${fontFamily}`;
  const paddingX = 14;
  const width = ctx.measureText(text).width + paddingX * 2;
  const height = 30;

  ctx.fillStyle = "rgba(251,241,228,0.9)";
  roundRect(ctx, x - width / 2, y - height / 2, width, height, 6);
  ctx.fill();

  ctx.fillStyle = "#2A2438";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBird(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, size: number = 2) {
  ctx.save();
  ctx.fillStyle = "#1B1026";
  const wingY = Math.round(Math.sin(time * 0.01 + x) * size * 1.5);

  // body
  ctx.fillRect(x, y, size, size);
  // left wing
  ctx.fillRect(x - size, y + wingY, size, size);
  ctx.fillRect(x - size * 2, y + Math.round(wingY * 1.5), size, size);
  // right wing
  ctx.fillRect(x + size, y + wingY, size, size);
  ctx.fillRect(x + size * 2, y + Math.round(wingY * 1.5), size, size);

  ctx.restore();
}

function drawTurtle(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, time: number, vx: number, label: string, fontFamily: string) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Render text tag
  ctx.font = `10px ${fontFamily}`;
  const textW = ctx.measureText(label).width;
  const paddingX = 4;
  const paddingY = 2;
  const labelX = x + w / 2;
  const labelY = y - 10;
  
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  roundRect(ctx, labelX - textW / 2 - paddingX, labelY - 5 - paddingY, textW + paddingX * 2, 10 + paddingY * 2, 3);
  ctx.fill();

  ctx.fillStyle = "#1B1026";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, labelX, labelY);

  const facing = vx < 0 ? 1 : -1;
  const cx = x + w / 2;
  ctx.translate(cx, 0);
  ctx.scale(facing, 1);
  ctx.translate(-cx, 0);

  const bob = Math.sin(time * 0.01) * 2; // animasi jalan naik turun

  // Tempurung (hijau)
  ctx.fillStyle = "#4B8B3B";
  ctx.fillRect(x + 6, y + 8 + bob, w - 12, h - 16);
  ctx.fillStyle = "#326226";
  ctx.fillRect(x + 8, y + 10 + bob, w - 16, h - 20); // pola dalam

  // Kaki (skin/kuning)
  ctx.fillStyle = "#F4C463";
  ctx.fillRect(x + 8, y + h - 8, 6, 8); // Kaki belakang
  ctx.fillRect(x + w - 14, y + h - 8, 6, 8); // Kaki depan

  // Kepala
  ctx.fillRect(x - 8, y + 14 + bob, 14, 12);
  // Mata
  ctx.fillStyle = "#000";
  ctx.fillRect(x - 4, y + 16 + bob, 4, 4);

  ctx.restore();
}

function drawHP(ctx: CanvasRenderingContext2D, hp: number) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const startX = CANVAS_WIDTH - 130;
  const startY = 20;

  for (let i = 0; i < 3; i++) {
    const isFull = i < hp;
    const x = startX + i * 40;
    const y = startY;

    // Hati pixel-art
    ctx.fillStyle = isFull ? "#E8768C" : "#4A3644"; // merah muda atau abu-abu gelap

    // Bentuk hati 
    ctx.beginPath();
    ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
    ctx.arc(x + 26, y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + 2, y + 14);
    ctx.lineTo(x + 18, y + 30);
    ctx.lineTo(x + 34, y + 14);
    ctx.fill();
  }
  ctx.restore();
}
