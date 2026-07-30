export type PlayerDrawState = {
  facing: 1 | -1;
  moving: boolean;
  grounded: boolean;
  animTimer: number;
};

/**
 * Karakter pixel orisinal: topi/scarf emas & rose (warna ciri khas kado ini),
 * dibangun dari persegi panjang sederhana bergaya chunky-pixel — bukan replika
 * karakter game manapun.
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

  // bayangan
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(x + 3, y + height + bob - 2, width - 6, 4);

  // kaki (2 kotak, bergantian naik-turun saat berjalan)
  ctx.fillStyle = "#2A2438";
  const legW = width * 0.3;
  ctx.fillRect(
    x + width * 0.12,
    y + height * 0.72 + Math.max(0, legLift) + bob,
    legW,
    height * 0.28 - Math.max(0, legLift)
  );
  ctx.fillRect(
    x + width * 0.58,
    y + height * 0.72 + Math.max(0, -legLift) + bob,
    legW,
    height * 0.28 - Math.max(0, -legLift)
  );

  // badan / scarf (rose)
  ctx.fillStyle = "#E8768C";
  ctx.fillRect(x + width * 0.1, y + height * 0.4 + bob, width * 0.8, height * 0.34);

  // lengan (skin tone) kiri-kanan
  ctx.fillStyle = "#F2C29A";
  ctx.fillRect(x - width * 0.05, y + height * 0.42 + bob, width * 0.16, height * 0.24);
  ctx.fillRect(x + width * 0.89, y + height * 0.42 + bob, width * 0.16, height * 0.24);

  // wajah (skin tone)
  ctx.fillStyle = "#F2C29A";
  ctx.fillRect(x + width * 0.16, y + height * 0.12 + bob, width * 0.68, height * 0.32);

  // topi (emas)
  ctx.fillStyle = "#F4C463";
  ctx.fillRect(x + width * 0.08, y + bob, width * 0.84, height * 0.16);
  ctx.fillRect(x + width * 0.02, y + height * 0.1 + bob, width * 0.3, height * 0.1);

  // mata (dua titik gelap)
  ctx.fillStyle = "#2A2438";
  ctx.fillRect(x + width * 0.32, y + height * 0.26 + bob, width * 0.1, height * 0.1);
  ctx.fillRect(x + width * 0.58, y + height * 0.26 + bob, width * 0.1, height * 0.1);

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
