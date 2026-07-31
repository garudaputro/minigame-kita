"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Controller from "@/components/Controller";
import MemoryModal from "@/components/MemoryModal";
import WinScreen from "@/components/WinScreen";
import { memories, Memory } from "@/lib/game-data";
import { Play } from "lucide-react";

// canvas pakai window/DOM langsung, aman dimuat hanya di client
const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
  ssr: false,
});

export default function Home() {
  const [collectedIds, setCollectedIds] = useState<Set<string>>(new Set());
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [won, setWon] = useState(false);
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [enemiesDefeated, setEnemiesDefeated] = useState(0);

  const handleCollect = useCallback((memory: Memory) => {
    setCollectedIds((prev) => {
      if (prev.has(memory.id)) return prev;
      const next = new Set(prev);
      next.add(memory.id);
      return next;
    });
    setActiveMemory(memory);
  }, []);

  const handleWin = useCallback((defeated: number) => {
    setEnemiesDefeated(defeated);
    setWon(true);
  }, []);

  const handleGameOver = useCallback(() => {
    setGameOver(true);
  }, []);

  const handleRestart = useCallback(() => {
    setCollectedIds(new Set());
    setActiveMemory(null);
    setWon(false);
    setEnemiesDefeated(0);
    window.location.reload();
  }, []);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-duskDeep px-0 py-4 sm:px-2">
      <AnimatePresence>
        {!started && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { staggerChildren: 0.3 } 
              },
              exit: { opacity: 0, y: -30 }
            }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-duskDeep px-6 text-center"
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="font-pixel text-base text-gold sm:text-4xl"
            >
              PETUALANGAN KENANGAN
            </motion.p>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="max-w-sm font-body text-parchment/80"
            >
              Nih yung aku kasih tau cara main nya ya, Gerakin pakai tombol panah di samping kiri, lompat pakai
              tombol LOMPAT. Kumpulkan semua box kenangan di sepanjang jalan dan kalahkan musuh kura-kura ya, nanti ada hadiah <span className="font-pixel  text-gold">SPECIAL</span> 😋.
              <br /><br />
              <span className="text-rose font-bold">PENTING:</span> Kamu cuma punya 3 nyawa. Lompat dan mendarat di atas kepala kura-kura untuk mengalahkannya!
            </motion.p>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <motion.button
                onClick={() => setStarted(true)}
                className="rounded-lg flex items-center gap-x-2 bg-gold px-8 py-3 font-pixel text-sm text-ink transition hover:bg-gold/90"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="h-5 w-5 fill-current" /> Kuyy
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {gameOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-duskDeep/90 px-6 text-center"
          >
            <p className="font-pixel text-xl text-rose sm:text-2xl">
              Umaaa ai Noob wkw, kamu kehabisan nyawa
            </p>
            
            <button
              onClick={handleRestart}
              className="rounded-lg bg-gold px-6 py-3 font-pixel text-xs text-ink transition hover:bg-gold/90"
            >
              Coba Lagi
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-3 flex w-full max-w-[800px] items-center justify-between px-2">
        <p className="font-pixel text-[10px] text-parchment sm:text-xs">
          KENANGAN: {collectedIds.size}/{memories.length}
        </p>
      </div>

      <GameCanvas
        paused={!!activeMemory || won || !started || gameOver}
        collectedIds={collectedIds}
        onCollect={handleCollect}
        onWin={handleWin}
        onGameOver={handleGameOver}
      />

      <Controller />
      <MemoryModal memory={activeMemory} onClose={() => setActiveMemory(null)} />
      {won && <WinScreen onRestart={handleRestart} memoriesCollected={collectedIds.size} enemiesDefeated={enemiesDefeated} />}

      {started && !won && (
        <audio
          src="/audio/bgm.mp3"
          autoPlay
          loop
          onError={(e) => {
            console.log("Audio file missing. Please add /public/audio/bgm.mp3");
          }}
        />
      )}
    </main>
  );
}
