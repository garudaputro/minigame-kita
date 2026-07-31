export type PlayerDrawState = {
  facing: 1 | -1;
  moving: boolean;
  grounded: boolean;
  animTimer: number;
};

/**
 * Karakter pixel laki-laki: kemeja biru, rambut pendek, celana gelap.
 * Satu karakter saja — dibangun dari persegi panjang bergaya chunky-pixel.
 */
export function drawPlayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  state: PlayerDrawState
) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  const cx = x + width / 2;
  ctx.translate(cx, 0);
  ctx.scale(state.facing, 1);
  ctx.translate(-cx, 0);

  const legLift = Math.round(
    state.grounded && state.moving
      ? Math.sin(state.animTimer * 0.02) * 4
      : 0
  );
  const bob = Math.round(state.grounded ? 0 : -3);

  // ── Bayangan ──
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(x + 4, y + height + bob - 2, width - 8, 4);

  // ── Kaki (celana gelap, 2 kaki bergantian) ──
  const legW = Math.floor(width * 0.28);
  const legH = Math.floor(height * 0.26);
  const legTop = y + Math.floor(height * 0.74) + bob;
  ctx.fillStyle = "#2A2438";
  ctx.fillRect(
    x + Math.floor(width * 0.12),
    legTop + Math.max(0, legLift),
    legW,
    legH - Math.max(0, legLift)
  );
  ctx.fillRect(
    x + Math.floor(width * 0.60),
    legTop + Math.max(0, -legLift),
    legW,
    legH - Math.max(0, -legLift)
  );

  // Sepatu sedikit lebih gelap
  ctx.fillStyle = "#1B1026";
  ctx.fillRect(x + Math.floor(width * 0.10), legTop + legH - 4 + Math.max(0, legLift), legW + 4, 4);
  ctx.fillRect(x + Math.floor(width * 0.58), legTop + legH - 4 + Math.max(0, -legLift), legW + 4, 4);

  // ── Badan (kemeja biru) ──
  ctx.fillStyle = "#5C8DA6";
  ctx.fillRect(
    x + Math.floor(width * 0.10),
    y + Math.floor(height * 0.40) + bob,
    Math.floor(width * 0.80),
    Math.floor(height * 0.36)
  );
  // Kancing kemeja
  ctx.fillStyle = "#FBF1E4";
  ctx.fillRect(x + Math.floor(width * 0.47), y + Math.floor(height * 0.44) + bob, 2, 2);
  ctx.fillRect(x + Math.floor(width * 0.47), y + Math.floor(height * 0.52) + bob, 2, 2);
  ctx.fillRect(x + Math.floor(width * 0.47), y + Math.floor(height * 0.60) + bob, 2, 2);

  // ── Lengan kiri & kanan (kulit) ──
  ctx.fillStyle = "#F2C29A";
  ctx.fillRect(
    x - Math.floor(width * 0.05),
    y + Math.floor(height * 0.42) + bob,
    Math.floor(width * 0.16),
    Math.floor(height * 0.24)
  );
  ctx.fillRect(
    x + Math.floor(width * 0.89),
    y + Math.floor(height * 0.42) + bob,
    Math.floor(width * 0.16),
    Math.floor(height * 0.24)
  );

  // ── Wajah (kulit) ──
  ctx.fillStyle = "#F2C29A";
  ctx.fillRect(
    x + Math.floor(width * 0.18),
    y + Math.floor(height * 0.12) + bob,
    Math.floor(width * 0.64),
    Math.floor(height * 0.30)
  );

  // ── Rambut pendek laki-laki (coklat tua) ──
  ctx.fillStyle = "#3A2510";
  // atas kepala
  ctx.fillRect(
    x + Math.floor(width * 0.18),
    y + bob - Math.floor(height * 0.04),
    Math.floor(width * 0.64),
    Math.floor(height * 0.18)
  );
  // sisi kiri
  ctx.fillRect(
    x + Math.floor(width * 0.18),
    y + bob,
    Math.floor(width * 0.12),
    Math.floor(height * 0.26)
  );
  // sisi kanan
  ctx.fillRect(
    x + Math.floor(width * 0.70),
    y + bob,
    Math.floor(width * 0.12),
    Math.floor(height * 0.26)
  );

  // ── Mata ──
  ctx.fillStyle = "#1B1026";
  ctx.fillRect(
    x + Math.floor(width * 0.30),
    y + Math.floor(height * 0.26) + bob,
    Math.floor(width * 0.10),
    Math.floor(height * 0.10)
  );
  ctx.fillRect(
    x + Math.floor(width * 0.60),
    y + Math.floor(height * 0.26) + bob,
    Math.floor(width * 0.10),
    Math.floor(height * 0.10)
  );

  // ── Alis ──
  ctx.fillStyle = "#3A2510";
  ctx.fillRect(
    x + Math.floor(width * 0.28),
    y + Math.floor(height * 0.22) + bob,
    Math.floor(width * 0.14),
    2
  );
  ctx.fillRect(
    x + Math.floor(width * 0.58),
    y + Math.floor(height * 0.22) + bob,
    Math.floor(width * 0.14),
    2
  );

  ctx.restore();
}

export function drawGoalHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  bobTimer: number
) {
  const poleHeight = 220;
  const bob = Math.round(Math.sin(bobTimer * 0.003) * 6);

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // tiang
  ctx.fillStyle = "#FBF1E4";
  ctx.fillRect(x, groundY - poleHeight, 6, poleHeight);

  // hati (dua lingkaran + segitiga, gaya blocky)
  const hx = x + 8;
  const hy = groundY - poleHeight + 30 + bob;
  ctx.fillStyle = "#E8768C";
  ctx.beginPath();
  ctx.arc(hx + 8, hy, 10, 0, Math.PI * 2);
  ctx.arc(hx + 24, hy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx - 2, hy + 4);
  ctx.lineTo(hx + 16, hy + 26);
  ctx.lineTo(hx + 34, hy + 4);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
