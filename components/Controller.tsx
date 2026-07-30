"use client";

function setKey(key: "left" | "right" | "jump", val: boolean) {
  const fn = (window as any).__setGameKey;
  if (fn) fn(key, val);
}

function pressHandlers(key: "left" | "right" | "jump") {
  return {
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      setKey(key, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      setKey(key, false);
    },
    onPointerLeave: () => setKey(key, false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };
}

export default function Controller() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex select-none items-end justify-between px-6 pb-6 sm:px-10 sm:pb-10">
      {/* D-pad kiri/kanan */}
      <div className="pointer-events-auto flex gap-3">
        <button
          {...pressHandlers("left")}
          aria-label="Gerak kiri"
          className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-parchment/40 bg-ink/70 text-2xl text-parchment shadow-lg active:bg-rose/60 sm:h-20 sm:w-20"
        >
          ◀
        </button>
        <button
          {...pressHandlers("right")}
          aria-label="Gerak kanan"
          className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-parchment/40 bg-ink/70 text-2xl text-parchment shadow-lg active:bg-rose/60 sm:h-20 sm:w-20"
        >
          ▶
        </button>
      </div>

      {/* Tombol lompat */}
      <button
        {...pressHandlers("jump")}
        aria-label="Lompat"
        className="pointer-events-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-parchment/40 bg-gold/90 font-pixel text-xs text-ink shadow-lg active:bg-gold sm:h-24 sm:w-24"
      >
        LOMPAT
      </button>
    </div>
  );
}
