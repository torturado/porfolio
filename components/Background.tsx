import React, { useEffect, useRef } from 'react';
import { CHARS } from '../constants';
import { Cell } from '../types';

const CELL_SIZE = 20;
const RADIUS = 150;
const FADE_TIMEOUT = 500;
const IDLE_TIMEOUT = 2000;

const getRandomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

const Background: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashlightRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);

  // Logic Refs (to avoid stale state in event listeners)
  const stateRef = useRef({
    activeCells: new Map<string, Cell>(),
    pregeneratedGrid: new Map<string, { char: string }>(),
    isIdle: false,
    lastMouseMove: 0,
    globalFadeStart: null as number | null,
  });

  const initGrid = (width: number, height: number) => {
    const cols = Math.ceil(width / CELL_SIZE);
    const rows = Math.ceil(height / CELL_SIZE);
    stateRef.current.pregeneratedGrid.clear();

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        stateRef.current.pregeneratedGrid.set(`${x},${y}`, { char: getRandomChar() });
      }
    }
  };

  useEffect(() => {
    stateRef.current.lastMouseMove = performance.now();

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        initGrid(window.innerWidth, window.innerHeight);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const state = stateRef.current;
      state.isIdle = false;
      state.globalFadeStart = null;
      state.lastMouseMove = performance.now();

      if (flashlightRef.current) {
        flashlightRef.current.style.left = `${e.clientX}px`;
        flashlightRef.current.style.top = `${e.clientY}px`;
        flashlightRef.current.style.opacity = '1';
      }

      const col = Math.floor(e.clientX / CELL_SIZE);
      const row = Math.floor(e.clientY / CELL_SIZE);
      const radiusInCells = Math.ceil(RADIUS / CELL_SIZE);

      for (let dy = -radiusInCells; dy <= radiusInCells; dy++) {
        for (let dx = -radiusInCells; dx <= radiusInCells; dx++) {
          const x = col + dx;
          const y = row + dy;

          // Distance check
          if (Math.sqrt(dx * dx + dy * dy) * CELL_SIZE >= RADIUS) continue;

          const key = `${x},${y}`;
          if (!state.activeCells.has(key)) {
            const gridCell = state.pregeneratedGrid.get(key);
            if (gridCell) {
              state.activeCells.set(key, {
                x,
                y,
                char: gridCell.char,
                startTime: performance.now()
              });
            }
          }
        }
      }
    };

    const animate = (time: number) => {
      if (!canvasRef.current) return;
      const ctx = canvasRef.current.getContext('2d', { alpha: false });
      if (!ctx) return;

      const state = stateRef.current;

      // Check Idle
      if (!state.isIdle && time - state.lastMouseMove > IDLE_TIMEOUT) {
        state.isIdle = true;
        state.globalFadeStart = time;
      }

      // Global Opacity Calculation
      let globalOpacity = 1;
      if (state.isIdle && state.globalFadeStart !== null) {
        const fadeElapsed = time - state.globalFadeStart;
        globalOpacity = Math.max(0, 1 - fadeElapsed / FADE_TIMEOUT);
        if (flashlightRef.current) {
            flashlightRef.current.style.opacity = String(globalOpacity);
        }
      }

      // Clear Canvas
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      // Draw Cells
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px monospace';

      const cellsToRemove: string[] = [];

      if (state.isIdle && globalOpacity === 0) {
        state.activeCells.clear();
      } else {
        state.activeCells.forEach((cell, key) => {
          const elapsed = time - cell.startTime;

          // Calculate cell individual fade out
          let alpha = Math.max(0, 1 - elapsed / FADE_TIMEOUT);

          // Combine with global fade out
          alpha *= globalOpacity;

          if (elapsed > FADE_TIMEOUT && !state.isIdle) {
             cellsToRemove.push(key);
          } else if (alpha <= 0) {
             cellsToRemove.push(key);
          } else {
            ctx.globalAlpha = alpha * 0.3;
            ctx.fillText(cell.char, cell.x * CELL_SIZE, cell.y * CELL_SIZE + CELL_SIZE);
          }
        });
      }

      cellsToRemove.forEach(key => state.activeCells.delete(key));

      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Initial setup
    handleResize();
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', userSelect: 'none', zIndex: 0 }}
      />
      <div
        ref={flashlightRef}
        style={{
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'opacity 0.3s ease',
          width: `${RADIUS * 2}px`,
          height: `${RADIUS * 2}px`,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
          borderRadius: '50%',
          left: '-999px',
          top: '-999px'
        }}
      />
    </>
  );
};

export default Background;
