"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const breakpoints = [
  { name: "7xl", min: 2816 },
  { name: "6xl", min: 2560 },
  { name: "5xl", min: 2304 },
  { name: "4xl", min: 2048 },
  { name: "3xl", min: 1792 },
  { name: "2xl", min: 1536 },
  { name: "xl", min: 1280 },
  { name: "lg", min: 1024 },
  { name: "md", min: 768 },
  { name: "sm", min: 640 },
  { name: "xs", min: 0 },
];

export function BreakpointIndicator() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    startX: number;
    startY: number;
  } | null>(null);

  useEffect(() => {
    const updateSize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: offset.x,
      startY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;

    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;

    setOffset({
      x: dragStartRef.current.startX + dx,
      y: dragStartRef.current.startY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleDoubleClick = () => {
    setOffset({ x: 0, y: 0 });
  };

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  const current =
    breakpoints.find((bp) => size.width >= bp.min) ??
    breakpoints[breakpoints.length - 1];

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      title="Drag to move • Double-click to reset position"
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        touchAction: "none",
      }}
      className={cn(
        "fixed right-5 bottom-40 z-50 rounded-md border border-zinc-700 bg-black/95 px-3 py-2 font-mono text-xs text-white shadow-lg select-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
      )}
    >
      <div>
        {size.width}px × {size.height}px
      </div>
      <div className="mt-0.5 text-center text-lime-400">
        {current.name}{" "}
        <span>
          {current.name === "xs" ? "(less than 640px)" : `(${current.min}px+)`}
        </span>
      </div>
    </div>
  );
}
