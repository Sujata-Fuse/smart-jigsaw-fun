import { useEffect, useMemo, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

interface Props {
  image: string;
  size?: number; // grid size (3 = 3x3)
  onSolved: (stats: { misses: number; placed: number }) => void;
  onProgress?: (placed: number, total: number, misses: number) => void;
}

// 3x3 jigsaw built with CSS background-position. Pieces are shuffled in a
// tray and dragged into the corresponding slots on the board above.
export function PuzzleBoard({ image, size = 3, onSolved, onProgress }: Props) {
  const total = size * size;
  const [placed, setPlaced] = useState<Set<number>>(new Set());
  const [misses, setMisses] = useState(0);
  const [shuffled, setShuffled] = useState<number[]>([]);
  const [dragging, setDragging] = useState<number | null>(null);
  const [hoverSlot, setHoverSlot] = useState<number | null>(null);
  const [shakeSlot, setShakeSlot] = useState<number | null>(null);
  const solvedRef = useRef(false);

  useEffect(() => {
    const arr = Array.from({ length: total }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setShuffled(arr);
    setPlaced(new Set());
    setMisses(0);
    solvedRef.current = false;
  }, [image, total]);

  const pieceStyle = useMemo(
    () => (idx: number) => {
      const row = Math.floor(idx / size);
      const col = idx % size;
      const pct = 100 / (size - 1);
      return {
        backgroundImage: `url(${image})`,
        backgroundSize: `${size * 100}% ${size * 100}%`,
        backgroundPosition: `${col * pct}% ${row * pct}%`,
      } as React.CSSProperties;
    },
    [image, size],
  );

  const tryPlace = (pieceIdx: number, slotIdx: number) => {
    if (pieceIdx === slotIdx) {
      sfx.place();
      const next = new Set(placed);
      next.add(pieceIdx);
      setPlaced(next);
      onProgress?.(next.size, total, misses);
      if (next.size === total && !solvedRef.current) {
        solvedRef.current = true;
        sfx.win();
        setTimeout(() => onSolved({ misses, placed: total }), 400);
      }
    } else {
      sfx.wrong();
      const nm = misses + 1;
      setMisses(nm);
      setShakeSlot(slotIdx);
      setTimeout(() => setShakeSlot(null), 400);
      onProgress?.(placed.size, total, nm);
    }
  };

  // Touch helpers
  const touchTargetRef = useRef<HTMLDivElement>(null);
  const handleTouchEnd = (pieceIdx: number, e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY) as HTMLElement | null;
    const slotEl = el?.closest("[data-slot]") as HTMLElement | null;
    setDragging(null);
    setHoverSlot(null);
    if (slotEl) {
      const slotIdx = Number(slotEl.dataset.slot);
      tryPlace(pieceIdx, slotIdx);
    }
  };

  return (
    <div ref={touchTargetRef} className="flex w-full flex-col items-center gap-4">
      {/* Board */}
      <div
        className="relative grid w-full max-w-[360px] gap-1 rounded-2xl bg-black/40 p-2 shadow-card"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)`, aspectRatio: "1 / 1" }}
      >
        {Array.from({ length: total }, (_, slotIdx) => {
          const isPlaced = placed.has(slotIdx);
          const isHover = hoverSlot === slotIdx;
          const isShake = shakeSlot === slotIdx;
          return (
            <div
              key={slotIdx}
              data-slot={slotIdx}
              onDragOver={(e) => {
                e.preventDefault();
                setHoverSlot(slotIdx);
              }}
              onDragLeave={() => setHoverSlot((c) => (c === slotIdx ? null : c))}
              onDrop={(e) => {
                e.preventDefault();
                const data = e.dataTransfer.getData("text/plain");
                setHoverSlot(null);
                if (data) tryPlace(Number(data), slotIdx);
              }}
              className={`relative rounded-md border-2 transition ${
                isPlaced
                  ? "border-transparent"
                  : isHover
                    ? "border-cyan/80 bg-cyan/10"
                    : "border-white/10 bg-white/5"
              } ${isShake ? "animate-pulse" : ""}`}
            >
              {isPlaced && (
                <div
                  className="absolute inset-0 rounded-md animate-pop-in"
                  style={pieceStyle(slotIdx)}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Tray */}
      <div
        className="grid w-full max-w-[360px] gap-2 rounded-2xl border border-white/10 bg-black/20 p-3"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
      >
        {shuffled.map((pieceIdx) => {
          const isPlaced = placed.has(pieceIdx);
          const isDrag = dragging === pieceIdx;
          return (
            <div
              key={pieceIdx}
              className="relative aspect-square rounded-md"
              style={{ touchAction: "none" }}
            >
              {!isPlaced && (
                <div
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", String(pieceIdx));
                    setDragging(pieceIdx);
                  }}
                  onDragEnd={() => {
                    setDragging(null);
                    setHoverSlot(null);
                  }}
                  onTouchStart={() => setDragging(pieceIdx)}
                  onTouchMove={(e) => {
                    const t = e.touches[0];
                    const el = document.elementFromPoint(
                      t.clientX,
                      t.clientY,
                    ) as HTMLElement | null;
                    const slotEl = el?.closest("[data-slot]") as HTMLElement | null;
                    setHoverSlot(slotEl ? Number(slotEl.dataset.slot) : null);
                  }}
                  onTouchEnd={(e) => handleTouchEnd(pieceIdx, e)}
                  className={`absolute inset-0 cursor-grab rounded-md shadow-card transition active:cursor-grabbing ${
                    isDrag ? "scale-95 opacity-60" : "hover:scale-105"
                  }`}
                  style={pieceStyle(pieceIdx)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
