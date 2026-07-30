"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Controller from "@/components/Controller";
import MemoryModal from "@/components/MemoryModal";
import WinScreen from "@/components/WinScreen";
import { memories, Memory } from "@/lib/game-data";

// canvas pakai window/DOM langsung, aman dimuat hanya di client
const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
  ssr: false,
});

export default function Home() {
  const [collectedIds, setCollectedIds] = useState<Set<string>>(new Set());
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [won, setWon] = useState(false);
  const [started, setStarted] = useState(false);

  const handleCollect = useCallback((memory: Memory) => {
    setCollectedIds((prev) => {
      if (prev.has(memory.id)) return prev;
      const next = new Set(prev);
      next.add(memory.id);
      return next;
    });
    setActiveMemory(memory);
  }, []);

  const handleWin = useCallback(() => {
    setWon(true);
  }, []);

  const handleRestart = useCallback(() => {
    setCollectedIds(new Set());
    setActiveMemory(null);
    setWon(false);
    window.location.reload();
  }, []);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-duskDeep px-2 py-4">
      {!started && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-duskDeep px-6 text-center">
          <p className="font-pixel text-base text-gold sm:text-xl">
            PETUALANGAN KENANGAN
          </p>
          <p className="max-w-sm font-body text-parchment/80">
            Gerak pakai tombol panah atau D-pad, lompat pakai spasi atau
            tombol LOMPAT. Kumpulkan semua kenangan di sepanjang jalan.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="rounded-lg bg-gold px-6 py-3 font-pixel text-xs text-ink transition hover:bg-gold/90"
          >
            Mulai
          </button>
        </div>
      )}

      <div className="mb-3 flex w-full max-w-[800px] items-center justify-between px-2">
        <p className="font-pixel text-[10px] text-parchment sm:text-xs">
          KENANGAN: {collectedIds.size}/{memories.length}
        </p>
      </div>

      <GameCanvas
        paused={!!activeMemory || won || !started}
        collectedIds={collectedIds}
        onCollect={handleCollect}
        onWin={handleWin}
      />

      <Controller />
      <MemoryModal memory={activeMemory} onClose={() => setActiveMemory(null)} />
      {won && <WinScreen onRestart={handleRestart} />}
    </main>
  );
}
