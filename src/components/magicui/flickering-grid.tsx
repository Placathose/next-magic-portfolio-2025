"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FlickeringGridProps {
  className?: string;
  squareSize?: number;
  gridGap?: number;
  color?: string;
  maxOpacity?: number;
  flickerChance?: number;
}

export function FlickeringGrid({
  className,
  squareSize = 4,
  gridGap = 6,
  color = "#6B7280",
  maxOpacity = 0.2,
  flickerChance = 0.05,
}: FlickeringGridProps) {
  const [flickeringSquares, setFlickeringSquares] = useState<Set<number>>(new Set());
  const [dimensions, setDimensions] = useState({ cols: 0, rows: 0 });

  useEffect(() => {
    // Set initial dimensions
    const updateDimensions = () => {
      const cols = Math.floor(window.innerWidth / (squareSize + gridGap));
      const rows = Math.floor(200 / (squareSize + gridGap));
      setDimensions({ cols, rows });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [squareSize, gridGap]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlickeringSquares((prev) => {
        const newSet = new Set(prev);
        
        // Remove some squares from flickering
        newSet.forEach((square) => {
          if (Math.random() > 0.7) {
            newSet.delete(square);
          }
        });

        // Add new squares to flickering
        const totalSquares = dimensions.cols * dimensions.rows;
        for (let i = 0; i < totalSquares; i++) {
          if (Math.random() < flickerChance) {
            newSet.add(i);
          }
        }

        return newSet;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [dimensions, squareSize, gridGap, flickerChance]);

  const squares = [];
  for (let i = 0; i < dimensions.cols * dimensions.rows; i++) {
    const isFlickering = flickeringSquares.has(i);
    squares.push(
      <div
        key={i}
        className={cn(
          "transition-opacity duration-300",
          isFlickering && "animate-pulse"
        )}
        style={{
          width: squareSize,
          height: squareSize,
          backgroundColor: color,
          opacity: isFlickering ? maxOpacity : 0,
        }}
      />
    );
  }

  return (
    <div
      className={cn("grid", className)}
      style={{
        gridTemplateColumns: `repeat(${dimensions.cols}, ${squareSize}px)`,
        gap: gridGap,
      }}
    >
      {squares}
    </div>
  );
}
