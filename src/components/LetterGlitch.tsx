"use client";

import { useRef, useEffect, useCallback } from "react";

interface LetterGlitchProps {
  targetText: string;
  glitchColors?: string[];
  className?: string;
  glitchSpeed?: number;
  scrambleSpeed?: number;
  onRevealed?: () => void;
}

export default function LetterGlitch({
  targetText,
  glitchColors = ["#61f9b1", "#42e09a", "#3ddc97"],
  className = "",
  glitchSpeed = 25,
  scrambleSpeed = 60,
  onRevealed,
}: LetterGlitchProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const charsRef = useRef<string[]>([]);
  const resolvedRef = useRef<boolean[]>([]);
  const lastGlitchRef = useRef(0);
  const fontSize = 72;
  const charWidth = 42;
  const charHeight = 80;

  const lettersAndSymbols =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789";

  const getRandomChar = useCallback(
    () => lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)],
    []
  );

  const getRandomColor = useCallback(
    () => glitchColors[Math.floor(Math.random() * glitchColors.length)],
    [glitchColors]
  );

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.clearRect(0, 0, w, h);
    ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    const totalWidth = charsRef.current.length * charWidth;
    const startX = (w - totalWidth) / 2;

    charsRef.current.forEach((char, i) => {
      const color = hexToRgb(getRandomColor());
      ctx.fillStyle = resolvedRef.current[i]
        ? "#dce5dc"
        : color
        ? `rgba(${color.r},${color.g},${color.b},0.9)`
        : "#61f9b1";
      ctx.fillText(char, startX + i * charWidth + charWidth / 2, h / 2);
    });
  }, [getRandomColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const parent = canvas.parentElement!;
    const rect = parent.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Initialize chars
    const text = targetText.toUpperCase();
    charsRef.current = text.split("").map(() => getRandomChar());
    resolvedRef.current = text.split("").map(() => false);

    let allResolved = false;

    const animate = (time: number) => {
      const now = Date.now();

      if (now - lastGlitchRef.current >= glitchSpeed && !allResolved) {
        // Scramble unresolved chars
        for (let i = 0; i < charsRef.current.length; i++) {
          if (!resolvedRef.current[i]) {
            // Chance to resolve
            if (Math.random() < 0.12) {
              charsRef.current[i] = text[i];
              resolvedRef.current[i] = true;
            } else {
              charsRef.current[i] = getRandomChar();
            }
          }
        }

        // Occasionally flip a resolved char back for early chaos
        const resolvedCount = resolvedRef.current.filter(Boolean).length;
        if (resolvedCount < text.length * 0.5) {
          const flipIndex = Math.floor(Math.random() * text.length);
          if (resolvedRef.current[flipIndex] && Math.random() < 0.05) {
            resolvedRef.current[flipIndex] = false;
            charsRef.current[flipIndex] = getRandomChar();
          }
        }

        draw();
        lastGlitchRef.current = now;
      }

      // Check if fully resolved
      if (!allResolved && resolvedRef.current.every(Boolean)) {
        allResolved = true;
        // Final smooth draw with correct text
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            const dpr = window.devicePixelRatio || 1;
            const w = canvas.width / dpr;
            const h = canvas.height / dpr;
            ctx.clearRect(0, 0, w, h);
            ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
            ctx.textBaseline = "middle";
            ctx.textAlign = "center";
            ctx.fillStyle = "#dce5dc";
            const totalWidth = text.length * charWidth;
            const startX = (w - totalWidth) / 2;
            text.split("").forEach((char, i) => {
              ctx.fillText(char, startX + i * charWidth + charWidth / 2, h / 2);
            });
          }
        }
        setTimeout(() => onRevealed?.(), 300);
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [targetText, glitchSpeed, getRandomChar, draw, onRevealed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
