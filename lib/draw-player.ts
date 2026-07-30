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

  function drawFigure(
    fx: number,
    fy: number,
    fWidth: number,
    fHeight: number,
    isFemale: boolean,
    zBob: number,
    zLegLift: number
  ) {
    // bayangan
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(fx + 3, fy + fHeight + zBob - 2, fWidth - 6, 4);

    // kaki (2 kotak, bergantian naik-turun saat berjalan)
    ctx.fillStyle = "#2A2438";
    const legW = fWidth * 0.3;
    ctx.fillRect(
      fx + fWidth * 0.12,
      fy + fHeight * 0.72 + Math.max(0, zLegLift) + zBob,
      legW,
      fHeight * 0.28 - Math.max(0, zLegLift)
    );
    ctx.fillRect(
      fx + fWidth * 0.58,
      fy + fHeight * 0.72 + Math.max(0, -zLegLift) + zBob,
      legW,
      fHeight * 0.28 - Math.max(0, -zLegLift)
    );

    // badan (baju)
    ctx.fillStyle = isFemale ? "#E8768C" : "#5C8DA6"; // female: rose, male: biru
    ctx.fillRect(fx + fWidth * 0.1, fy + fHeight * 0.4 + zBob, fWidth * 0.8, fHeight * 0.34);

    // lengan kiri-kanan
    ctx.fillStyle = "#F2C29A";
    ctx.fillRect(fx - fWidth * 0.05, fy + fHeight * 0.42 + zBob, fWidth * 0.16, fHeight * 0.24);
    ctx.fillRect(fx + fWidth * 0.89, fy + fHeight * 0.42 + zBob, fWidth * 0.16, fHeight * 0.24);

    // wajah
    ctx.fillStyle = "#F2C29A";
    ctx.fillRect(fx + fWidth * 0.16, fy + fHeight * 0.12 + zBob, fWidth * 0.68, fHeight * 0.32);

    // rambut
    if (isFemale) {
      ctx.fillStyle = "#2A2438"; 
      ctx.fillRect(fx + fWidth * 0.16, fy + zBob, fWidth * 0.68, fHeight * 0.15); // atas
      ctx.fillRect(fx + fWidth * 0.16, fy + zBob, fWidth * 0.18, fHeight * 0.45); // samping kiri panjang
      ctx.fillRect(fx + fWidth * 0.66, fy + zBob, fWidth * 0.18, fHeight * 0.45); // samping kanan panjang
      
      // pita
      ctx.fillStyle = "#F4C463";
      ctx.fillRect(fx + fWidth * 0.6, fy - fHeight * 0.05 + zBob, fWidth * 0.2, fHeight * 0.1);
    } else {
      ctx.fillStyle = "#2A2438"; 
      ctx.fillRect(fx + fWidth * 0.16, fy + zBob - fHeight * 0.05, fWidth * 0.68, fHeight * 0.2); // rambut gaya pendek
      ctx.fillRect(fx + fWidth * 0.16, fy + zBob, fWidth * 0.1, fHeight * 0.25);
    }

    // mata
    ctx.fillStyle = "#1B1026";
    ctx.fillRect(fx + fWidth * 0.32, fy + fHeight * 0.26 + zBob, fWidth * 0.1, fHeight * 0.1);
    ctx.fillRect(fx + fWidth * 0.58, fy + fHeight * 0.26 + zBob, fWidth * 0.1, fHeight * 0.1);
  }

  // Draw female slightly behind and to the left (when facing right)
  const offsetDistance = width * 0.6;
  drawFigure(x - offsetDistance, y, width, height, true, bob, legLift);
  
  // Draw male in front
  drawFigure(x, y, width, height, false, bob, legLift);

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
