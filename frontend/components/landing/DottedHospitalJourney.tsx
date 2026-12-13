"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";

interface Dot3D {
  x: number;
  y: number;
  z: number;
  r: number;
  color: "ink" | "burgundy" | "terracotta" | "sage" | "muted";
  /** If set, dot belongs to the gentle organic wound contour */
  woundRatio?: number;
}

const CHAPTERS = [
  { id: "00", label: "Dotted Hospital", progress: 0.04 },
  { id: "01", label: "Corridor", progress: 0.24 },
  { id: "02", label: "Hospital Room", progress: 0.46 },
  { id: "03", label: "Wound & Cure", progress: 0.72 },
  { id: "04", label: "Platform", progress: 0.96 },
] as const;

/**
 * Generates a high-density 3D dotted hospital world:
 * - z = 280       : Dense dotted Hospital Exterior
 * - z = 320..740  : Dense dotted Hospital Corridor
 * - z = 760..1050 : Hospital Room + Bed + High-density anatomical Hand & organic Wound
 */
function buildHospitalWorld(): Dot3D[] {
  const pts: Dot3D[] = [];

  const addLine = (
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    steps: number,
    color: Dot3D["color"],
    r = 1.3
  ) => {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      pts.push({
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
        z: z1 + (z2 - z1) * t,
        r,
        color,
      });
    }
  };

  // --- 1. DENSE HOSPITAL EXTERIOR (z = 280) ---
  const ez = 280;
  addLine(-340, -178, ez, 340, -178, ez, 130, "ink", 1.5);
  addLine(-340, -166, ez, 340, -166, ez, 110, "muted", 1.1);
  addLine(-340, 120, ez, -76, 120, ez, 52, "ink", 1.5);
  addLine(76, 120, ez, 340, 120, ez, 52, "ink", 1.5);
  addLine(-340, -178, ez, -340, 120, ez, 64, "ink", 1.5);
  addLine(340, -178, ez, 340, 120, ez, 64, "ink", 1.5);

  // Dense architectural stone stippling across facade
  for (let fx = -328; fx <= 328; fx += 9) {
    for (let fy = -156; fy <= 112; fy += 9) {
      if (Math.abs(fx) < 86 && fy > -52) continue;
      pts.push({ x: fx, y: fy, z: ez, r: 0.72, color: "muted" });
    }
  }

  // Entrance canopy & burgundy portal
  addLine(-98, -50, ez - 12, 98, -50, ez - 12, 54, "burgundy", 1.8);
  addLine(-98, -42, ez - 12, 98, -42, ez - 12, 48, "burgundy", 1.4);
  addLine(-76, -50, ez, -76, 120, ez, 44, "burgundy", 1.7);
  addLine(76, -50, ez, 76, 120, ez, 44, "burgundy", 1.7);
  addLine(-76, -50, ez, 76, -50, ez, 40, "burgundy", 1.7);
  addLine(0, -50, ez, 0, 120, ez, 36, "muted", 1.1);

  // Bold, thick hospital cross (+) emblem above entrance
  for (let offset = -5; offset <= 5; offset += 2.5) {
    addLine(offset, -134, ez - 2, offset, -80, ez - 2, 24, "terracotta", 1.7);
    addLine(-27, -107 + offset, ez - 2, 27, -107 + offset, ez - 2, 24, "terracotta", 1.7);
  }
  // Crisp burgundy border around the thick cross
  addLine(-6, -135, ez - 2, 6, -135, ez - 2, 6, "burgundy", 1.5);
  addLine(-6, -79, ez - 2, 6, -79, ez - 2, 6, "burgundy", 1.5);
  addLine(-28, -113, ez - 2, -28, -101, ez - 2, 6, "burgundy", 1.5);
  addLine(28, -113, ez - 2, 28, -101, ez - 2, 6, "burgundy", 1.5);

  // Dense facade windows
  for (const wx of [-280, -214, -148, 148, 214, 280]) {
    for (const wy of [-132, -72, -12, 48]) {
      addLine(wx - 20, wy - 15, ez, wx + 20, wy - 15, ez, 12, "ink", 1.15);
      addLine(wx - 20, wy + 15, ez, wx + 20, wy + 15, ez, 12, "ink", 1.15);
      addLine(wx - 20, wy - 15, ez, wx - 20, wy + 15, ez, 10, "ink", 1.15);
      addLine(wx + 20, wy - 15, ez, wx + 20, wy + 15, ez, 10, "ink", 1.15);
      addLine(wx, wy - 15, ez, wx, wy + 15, ez, 8, "muted", 0.9);
    }
  }

  // --- 2. DENSE HOSPITAL CORRIDOR (z = 320 -> 740) ---
  addLine(-114, -88, 320, -114, -88, 740, 84, "muted", 1.3);
  addLine(114, -88, 320, 114, -88, 740, 84, "muted", 1.3);
  addLine(-114, 116, 320, -114, 116, 740, 84, "ink", 1.4);
  addLine(114, 116, 320, 114, 116, 740, 84, "ink", 1.4);
  addLine(-58, 116, 320, -58, 116, 740, 56, "muted", 0.9);
  addLine(58, 116, 320, 58, 116, 740, 56, "muted", 0.9);

  for (let z = 340; z <= 730; z += 36) {
    addLine(-114, -88, z, 114, -88, z, 34, "muted", 1.15);
    addLine(-114, -88, z, -114, 116, z, 30, "muted", 1.15);
    addLine(114, -88, z, 114, 116, z, 30, "muted", 1.15);
    addLine(-28, -84, z, 28, -84, z, 14, "terracotta", 1.5);
  }

  // Corridor wall frames (perspective framed medical boards on left & right walls)
  for (const cz of [450, 595]) {
    // Left wall frame
    addLine(-112, -38, cz, -112, -38, cz + 46, 12, "burgundy", 1.35);
    addLine(-112, 16, cz, -112, 16, cz + 46, 12, "burgundy", 1.35);
    addLine(-112, -38, cz, -112, 16, cz, 12, "burgundy", 1.35);
    addLine(-112, -38, cz + 46, -112, 16, cz + 46, 12, "burgundy", 1.35);
    // Right wall frame
    addLine(112, -38, cz, 112, -38, cz + 46, 12, "burgundy", 1.35);
    addLine(112, 16, cz, 112, 16, cz + 46, 12, "burgundy", 1.35);
    addLine(112, -38, cz, 112, 16, cz, 12, "burgundy", 1.35);
    addLine(112, -38, cz + 46, 112, 16, cz + 46, 12, "burgundy", 1.35);
  }

  // --- 3. HOSPITAL ROOM ENTRY & INTERIOR (z = 740 -> 1060) ---
  const rz = 760;
  addLine(-114, -88, rz, 114, -88, rz, 36, "burgundy", 1.6);
  addLine(-88, -72, rz, -88, 116, rz, 32, "burgundy", 1.6);
  addLine(88, -72, rz, 88, 116, rz, 32, "burgundy", 1.6);

  const bz = 1045;
  addLine(-250, -125, bz, 250, -125, bz, 54, "muted", 1.3);
  addLine(-250, 120, bz, 250, 120, bz, 54, "muted", 1.3);
  addLine(78, -90, bz, 200, -90, bz, 24, "ink", 1.5);
  addLine(78, 26, bz, 200, 26, bz, 24, "ink", 1.5);
  addLine(78, -90, bz, 78, 26, bz, 22, "ink", 1.5);
  addLine(200, -90, bz, 200, 26, bz, 22, "ink", 1.5);
  addLine(139, -90, bz, 139, 26, bz, 18, "muted", 1.1);

  // Room back wall frames (medical charts / anatomical frames on wall)
  for (const fx of [-165, -85]) {
    addLine(fx - 26, -78, bz, fx + 26, -78, bz, 14, "burgundy", 1.45);
    addLine(fx - 26, -18, bz, fx + 26, -18, bz, 14, "burgundy", 1.45);
    addLine(fx - 26, -78, bz, fx - 26, -18, bz, 14, "burgundy", 1.45);
    addLine(fx + 26, -78, bz, fx + 26, -18, bz, 14, "burgundy", 1.45);
    // Inner chart / ECG line inside frame
    addLine(fx - 18, -48, bz, fx - 6, -48, bz, 4, "terracotta", 1.2);
    addLine(fx - 6, -48, bz, fx - 2, -62, bz, 4, "terracotta", 1.2);
    addLine(fx - 2, -62, bz, fx + 3, -36, bz, 5, "terracotta", 1.2);
    addLine(fx + 3, -36, bz, fx + 8, -48, bz, 4, "terracotta", 1.2);
    addLine(fx + 8, -48, bz, fx + 18, -48, bz, 4, "terracotta", 1.2);
  }

  // Hospital bed
  addLine(-145, 58, 890, 80, 58, 890, 44, "ink", 1.5);
  addLine(-145, 90, 890, 80, 90, 890, 44, "muted", 1.3);
  addLine(-145, 16, 1012, -145, 96, 1012, 20, "burgundy", 1.6);
  addLine(-145, 16, 1012, 70, 16, 1012, 38, "burgundy", 1.6);
  addLine(-145, 58, 890, -145, 58, 1012, 24, "muted", 1.2);
  addLine(80, 58, 890, 80, 58, 1012, 24, "muted", 1.2);

  // Doctor's clinical table / desk (right side of room, z = 885 -> 955)
  addLine(102, 48, 890, 178, 48, 890, 22, "ink", 1.55); // table front top
  addLine(102, 55, 890, 178, 55, 890, 20, "muted", 1.25); // apron
  addLine(102, 48, 890, 102, 48, 955, 16, "ink", 1.4); // left depth
  addLine(178, 48, 890, 178, 48, 955, 16, "ink", 1.4); // right depth
  addLine(102, 48, 955, 178, 48, 955, 20, "muted", 1.3); // back edge
  // Table legs
  addLine(106, 55, 892, 106, 112, 892, 14, "ink", 1.35);
  addLine(174, 55, 892, 174, 112, 892, 14, "ink", 1.35);
  addLine(106, 55, 952, 106, 112, 952, 14, "muted", 1.2);
  addLine(174, 55, 952, 174, 112, 952, 14, "muted", 1.2);
  // Clipboard / medical chart & desk lamp on doctor's table
  addLine(116, 46, 910, 140, 46, 910, 8, "terracotta", 1.4);
  addLine(116, 46, 926, 140, 46, 926, 8, "terracotta", 1.4);
  addLine(116, 46, 910, 116, 46, 926, 6, "terracotta", 1.4);
  addLine(140, 46, 910, 140, 46, 926, 6, "terracotta", 1.4);
  addLine(160, 46, 932, 160, 22, 932, 8, "burgundy", 1.4);
  addLine(152, 22, 932, 168, 22, 932, 6, "burgundy", 1.5);

  // IV stand & bedside monitor (left of bed)
  addLine(-158, -42, 955, -158, 108, 955, 28, "muted", 1.25);
  addLine(-170, -42, 955, -146, -42, 955, 8, "burgundy", 1.4);
  addLine(-148, -38, 955, -148, -22, 955, 6, "terracotta", 1.3);
  addLine(-185, -20, 920, -145, -20, 920, 14, "ink", 1.4);
  addLine(-185, 18, 920, -145, 18, 920, 14, "ink", 1.4);
  addLine(-185, -20, 920, -185, 18, 920, 12, "ink", 1.4);
  addLine(-145, -20, 920, -145, 18, 920, 12, "ink", 1.4);
  addLine(-165, 18, 920, -165, 106, 920, 20, "muted", 1.2);

  const addCurve = (
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number],
    p3: [number, number, number],
    steps: number,
    color: Dot3D["color"],
    r = 1.3
  ) => {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const x =
        u * u * u * p0[0] +
        3 * u * u * t * p1[0] +
        3 * u * t * t * p2[0] +
        t * t * t * p3[0];
      const y =
        u * u * u * p0[1] +
        3 * u * u * t * p1[1] +
        3 * u * t * t * p2[1] +
        t * t * t * p3[1];
      const z =
        u * u * u * p0[2] +
        3 * u * u * t * p1[2] +
        3 * u * t * t * p2[2] +
        t * t * t * p3[2];
      pts.push({ x, y, z, r, color });
    }
  };

  // --- 4. GRACEFUL RESTING HAND + ORGANIC WOUND ON BED (z = 935) ---
  const hz = 935;
  // Smooth forearm & wrist tapering cleanly into the resting dorsal palm
  addCurve([-76, 54, hz], [-48, 51, hz], [-28, 46, hz], [-16, 42, hz], 40, "ink", 1.35);
  addCurve([-72, 72, hz], [-45, 68, hz], [-26, 65, hz], [-12, 63, hz], 40, "ink", 1.35);

  // Subtle light forearm stipple shading (airy, non-scary)
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const x = -68 + t * 52;
    const topY = 53 - t * 10;
    const botY = 71 - t * 8;
    addLine(x, topY + 3, hz + 0.5, x, botY - 3, hz - 0.5, 4, "muted", 0.75);
  }

  // Graceful dorsal palm & natural thumb connection
  addCurve([-16, 42, hz], [-4, 34, hz], [10, 31, hz], [24, 34, hz], 34, "ink", 1.4);
  addCurve([-12, 63, hz], [-4, 67, hz], [4, 71, hz], [12, 74, hz], 22, "ink", 1.35);
  // Natural resting thumb curving smoothly forward & slightly down (no palm overlap)
  addCurve([12, 74, hz - 2], [22, 77, hz - 3], [32, 75, hz - 4], [35, 70, hz - 4], 20, "ink", 1.35);
  addCurve([35, 70, hz - 4], [34, 65, hz - 3], [26, 63, hz - 2], [18, 61, hz - 1], 18, "ink", 1.3);
  addCurve([18, 61, hz - 1], [22, 59, hz], [24, 58, hz], [22, 56, hz], 8, "ink", 1.25);
  addLine(14, 69, hz - 2, 28, 70, hz - 3, 8, "muted", 0.75);

  // 4 Graceful articulated fingers
  const fingers: Array<{
    base: [number, number, number];
    mid: [number, number, number];
    tip: [number, number, number];
    width: number;
  }> = [
    { base: [24, 35, hz], mid: [44, 32, hz - 2], tip: [59, 36, hz - 4], width: 4.5 },
    { base: [26, 42, hz], mid: [49, 40, hz - 2], tip: [66, 44, hz - 4], width: 4.6 },
    { base: [25, 49, hz], mid: [46, 49, hz - 2], tip: [61, 52, hz - 4], width: 4.3 },
    { base: [22, 56, hz], mid: [38, 57, hz - 2], tip: [50, 60, hz - 4], width: 3.8 },
  ];

  for (const f of fingers) {
    const hw = f.width * 0.5;
    addCurve(
      [f.base[0], f.base[1] - hw, f.base[2]],
      [f.mid[0] - 4, f.mid[1] - hw - 1, f.mid[2]],
      [f.mid[0] + 6, f.mid[1] - hw, f.mid[2]],
      [f.tip[0], f.tip[1] - hw * 0.7, f.tip[2]],
      28,
      "ink",
      1.25
    );
    addCurve(
      [f.base[0], f.base[1] + hw, f.base[2]],
      [f.mid[0] - 4, f.mid[1] + hw, f.mid[2]],
      [f.mid[0] + 6, f.mid[1] + hw, f.mid[2]],
      [f.tip[0], f.tip[1] + hw * 0.7, f.tip[2]],
      28,
      "ink",
      1.25
    );
    addCurve(
      [f.tip[0], f.tip[1] - hw * 0.7, f.tip[2]],
      [f.tip[0] + 3, f.tip[1] - hw * 0.3, f.tip[2]],
      [f.tip[0] + 3, f.tip[1] + hw * 0.3, f.tip[2]],
      [f.tip[0], f.tip[1] + hw * 0.7, f.tip[2]],
      10,
      "ink",
      1.2
    );
    addLine(f.mid[0] - 2, f.mid[1] - hw * 0.7, f.mid[2], f.mid[0] - 2, f.mid[1] + hw * 0.7, f.mid[2], 5, "muted", 0.85);
    addLine(f.base[0] + 4, f.base[1], f.base[2], f.tip[0] - 3, f.tip[1], f.tip[2], 14, "muted", 0.75);
  }

  // Subtle knuckle ridge dots
  addCurve([22, 35, hz - 1], [25, 42, hz - 1], [24, 50, hz - 1], [21, 56, hz - 1], 18, "burgundy", 1.15);

  // Clean, gentle organic wound contour on the dorsal hand (NOT a rectangle, NOT scary)
  const wcx = 4;
  const wcy = 48;
  for (let ring = 1; ring <= 4; ring++) {
    const ratio = ring / 4;
    const steps = 16 + ring * 10;
    for (let i = 0; i < steps; i++) {
      const theta = (i / steps) * Math.PI * 2;
      const organicR =
        (7.8 * ratio) *
        (1 + 0.16 * Math.sin(3 * theta + 0.4) + 0.1 * Math.cos(4 * theta - 0.5));
      pts.push({
        x: wcx + Math.cos(theta) * organicR * 1.15,
        y: wcy + Math.sin(theta) * organicR * 0.85,
        z: hz - 2.5,
        r: ring === 4 ? 1.35 : 0.95,
        color: ring === 4 ? "burgundy" : "terracotta",
        woundRatio: ratio,
      });
    }
  }

  return pts;
}

const COLOR_MAP: Record<Dot3D["color"], string> = {
  ink: "#242424",
  burgundy: "#350D18",
  terracotta: "#B85E46",
  sage: "#78836B",
  muted: "#8C847B",
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Draws a luminous glowing 4-point star sparkle (✦) with soft radial halo */
function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number
) {
  if (size <= 0.5 || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha * 0.45;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 1.9);
  grad.addColorStop(0, "rgba(255, 252, 245, 0.95)");
  grad.addColorStop(0.45, "rgba(255, 240, 218, 0.45)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, size * 1.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = Math.min(1, alpha * 1.1);
  ctx.fillStyle = "#FFFFFF";
  ctx.shadowColor = "rgba(255, 248, 232, 0.95)";
  ctx.shadowBlur = size * 0.9;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
  ctx.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
  ctx.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
  ctx.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function DottedHospitalJourney() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<Dot3D[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest < 0.20) setActiveChapter(0);
    else if (latest < 0.42) setActiveChapter(1);
    else if (latest < 0.62) setActiveChapter(2);
    else if (latest < 0.87) setActiveChapter(3);
    else setActiveChapter(4);
  });

  useEffect(() => {
    worldRef.current = buildHospitalWorld();
  }, []);

  // Calm, high-density 3D projection + organic wound healing + sparkle
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const p = smoothProgress.get();
      // Smoothly darken background from #F8F7F4 -> deep burgundy-espresso #1D1115
      // as we enter the room & focus on the wound so the luminous sparkles pop!
      const darkT = Math.max(0, Math.min(1, (p - 0.42) / 0.16));
      const bgR = Math.round(lerp(248, 29, darkT));
      const bgG = Math.round(lerp(247, 17, darkT));
      const bgB = Math.round(lerp(244, 21, darkT));
      ctx.fillStyle = `rgb(${bgR}, ${bgG}, ${bgB})`;
      ctx.fillRect(0, 0, w, h);

      // Camera glides from 0 (hospital exterior) -> 855 (close-up on hand at z=935)
      const camZ = Math.min(855, (p / 0.84) * 855);
      const focal = Math.min(w, h) * 0.6;
      const cx = w * 0.5;
      const cy = h * (0.48 - Math.min(1, p / 0.84) * 0.12);

      // Cure progress: 0 before 0.60, vanishes smoothly 0 -> 1 between 0.60 and 0.78
      const cure = Math.max(0, Math.min(1, (p - 0.60) / 0.18));

      const pts = worldRef.current;
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const dz = pt.z - camZ;
        if (dz <= 16 || dz > 640) continue;

        const scale = focal / dz;
        const sx = cx + pt.x * scale;
        const sy = cy + pt.y * scale;

        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;

        const nearFade = Math.min(1, (dz - 16) / 40);
        const farFade = Math.max(0, 1 - dz / 640);
        let alpha = Math.min(0.95, nearFade * farFade * 1.15);
        if (alpha <= 0.04) continue;

        // Adapt dot colors smoothly when background darkens
        let dotColor = COLOR_MAP[pt.color];
        if (darkT > 0.35) {
          if (pt.color === "ink") dotColor = "#F8F7F4";
          else if (pt.color === "muted") dotColor = "#A89E96";
          else if (pt.color === "burgundy") dotColor = "#D98A75";
          else if (pt.color === "terracotta") dotColor = "#E07A5F";
        }
        let dotR = Math.max(0.75, pt.r * Math.min(1.9, scale * 0.52));

        // Organic wound vanishing journey: outer rings dissolve into soft glow then vanish
        if (pt.woundRatio !== undefined) {
          const threshold = 1 - cure;
          if (pt.woundRatio > threshold + 0.14) {
            continue; // completely vanished
          } else if (pt.woundRatio > threshold) {
            const fadeBand = 1 - (pt.woundRatio - threshold) / 0.14;
            dotColor = "#FFF6E8";
            dotR *= 1.25;
            alpha *= Math.max(0, fadeBand);
          }
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Abundant luminous glowing sparkles + full-screen glow into the next page (p >= 0.74)
      if (p >= 0.74 && p <= 0.94) {
        const handDz = 935 - camZ;
        if (handDz > 20) {
          const hs = focal / handDz;
          const hcx = cx + 4 * hs;
          const hcy = cy + 48 * hs;

          // Expanding luminous glow from healed hand to fill the screen
          const glowProgress = Math.max(0, Math.min(1, (p - 0.78) / 0.12));
          if (glowProgress > 0) {
            const maxRad = Math.hypot(w, h) * 0.85;
            const glowGrad = ctx.createRadialGradient(
              hcx,
              hcy,
              0,
              hcx,
              hcy,
              Math.max(40, maxRad * glowProgress)
            );
            glowGrad.addColorStop(0, `rgba(255, 253, 249, ${Math.min(0.96, glowProgress * 1.15)})`);
            glowGrad.addColorStop(0.55, `rgba(248, 247, 244, ${Math.min(0.9, glowProgress * 0.95)})`);
            glowGrad.addColorStop(1, `rgba(248, 247, 244, ${Math.max(0, (glowProgress - 0.45) * 1.8)})`);
            ctx.globalAlpha = 1;
            ctx.fillStyle = glowGrad;
            ctx.fillRect(0, 0, w, h);
          }

          // 28 pure luminous glowing sparkles blooming outward across the screen
          const sp = Math.min(1, (p - 0.74) / 0.12);
          const fadeOut = p > 0.88 ? Math.max(0, 1 - (p - 0.88) / 0.06) : 1;
          for (let s = 0; s < 28; s++) {
            const angle = s * 2.39996; // golden angle distribution
            const dist = (14 + (s % 7) * 26) * (0.35 + sp * 1.35);
            const sx = hcx + Math.cos(angle) * dist * (w > 640 ? 1.55 : 1.0);
            const sy = hcy + Math.sin(angle) * dist * 0.9;
            const delay = (s % 5) * 0.12;
            const localSp = Math.max(0, Math.min(1, (sp - delay) / (1 - delay)));
            const size = (6 + (s % 4) * 5.5) * Math.sin(localSp * Math.PI * 0.65);
            const alpha = Math.sin(localSp * Math.PI * 0.8) * fadeOut;
            drawSparkle(ctx, sx, sy, size, alpha);
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    const unsubscribe = smoothProgress.on("change", draw);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion, smoothProgress]);

  const scrollToChapter = (targetProgress: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const t0Opacity = useTransform(smoothProgress, [0, 0.14, 0.21], [1, 1, 0]);
  const t1Opacity = useTransform(
    smoothProgress,
    [0.19, 0.25, 0.36, 0.43],
    [0, 1, 1, 0]
  );
  const t2Opacity = useTransform(
    smoothProgress,
    [0.41, 0.47, 0.57, 0.63],
    [0, 1, 1, 0]
  );
  const t3Opacity = useTransform(
    smoothProgress,
    [0.61, 0.67, 0.82, 0.87],
    [0, 1, 1, 0]
  );
  const t4Opacity = useTransform(smoothProgress, [0.86, 0.92, 1], [0, 1, 1]);

  if (prefersReducedMotion) {
    return (
      <section className="border-b border-[#E9E5DF] bg-[#F8F7F4] py-14">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
            WoundTrack Edge
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold text-[#242424] sm:text-5xl">
            Observe. Analyse. Monitor.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#707070]">
            An AI-assisted research platform for longitudinal wound-image
            observation, segmentation and healing-status classification.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#350D18] px-5 text-sm font-semibold text-[#FFFFFF]"
            >
              <span>Launch Platform</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="WoundTrack Edge dotted hospital journey"
      className="relative h-[440vh] border-b border-[#E9E5DF] bg-[#F8F7F4]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#F8F7F4]">
        {/* Top Minimal Chapter Track */}
        <div className="absolute inset-x-0 top-0 z-30 border-b border-[#E9E5DF] bg-[#F8F7F4]/90 backdrop-blur-xs">
          <div className="mx-auto flex h-11 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6">
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[#707070] sm:inline">
              Hospital Journey
            </span>
            <div className="flex flex-1 items-center justify-center gap-2 sm:max-w-md">
              {CHAPTERS.map((ch, idx) => {
                const active = idx === activeChapter;
                const passed = idx < activeChapter;
                return (
                  <React.Fragment key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(ch.progress)}
                      aria-label={`Jump to ${ch.label}`}
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        active
                          ? "bg-[#350D18] font-semibold text-[#FFFFFF]"
                          : passed
                          ? "text-[#B85E46]"
                          : "text-[#707070] hover:text-[#242424]"
                      }`}
                    >
                      {ch.id}
                    </button>
                    {idx < CHAPTERS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`hidden h-px flex-1 sm:block ${
                          passed ? "bg-[#B85E46]" : "bg-[#E9E5DF]"
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            <span className="font-mono text-[11px] font-medium text-[#242424]">
              {CHAPTERS[activeChapter].id} · {CHAPTERS[activeChapter].label}
            </span>
          </div>
        </div>

        {/* High-Density 3D Dotted Hospital Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Chapter 00: Hospital Exterior */}
        <motion.div
          style={{ opacity: t0Opacity }}
          aria-hidden={activeChapter !== 0}
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-12 md:px-6 lg:pb-16"
        >
          <div className="max-w-xl rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF]/92 p-5 shadow-xs backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
              WoundTrack Edge
            </p>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold leading-tight text-[#242424] sm:text-4xl">
              Every observation tells a story.
            </h1>
            <p className="mt-2 text-sm text-[#707070]">
              Scroll to move from the hospital entrance into the patient room.
            </p>
          </div>
        </motion.div>

        {/* Chapter 01: Entering Corridor */}
        <motion.div
          style={{ opacity: t1Opacity }}
          aria-hidden={activeChapter !== 1}
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-12 md:px-6 lg:pb-16"
        >
          <div className="max-w-lg rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF]/92 p-5 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
              01 · Entering the Hospital
            </p>
            <p className="font-editorial mt-1.5 text-2xl font-semibold text-[#242424]">
              Consistent visual records from reception to bedside.
            </p>
          </div>
        </motion.div>

        {/* Chapter 02: Entering Patient Room */}
        <motion.div
          style={{ opacity: t2Opacity }}
          aria-hidden={activeChapter !== 2}
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-12 md:px-6 lg:pb-16"
        >
          <div className="max-w-lg rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF]/92 p-5 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
              02 · Inside the Hospital Room
            </p>
            <p className="font-editorial mt-1.5 text-2xl font-semibold text-[#242424]">
              Approaching the bedside care site in calm daylight.
            </p>
          </div>
        </motion.div>

        {/* Chapter 03: Organic Wound & Cure Sparkle */}
        <motion.div
          style={{ opacity: t3Opacity }}
          aria-hidden={activeChapter !== 3}
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-12 md:px-6 lg:pb-16"
        >
          <div className="max-w-xl rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF]/92 p-5 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#78836B]">
              03 · Wound Observation &amp; Recovery
            </p>
            <p className="font-editorial mt-1.5 text-2xl font-semibold text-[#242424]">
              Monitoring requires more than a single observation.
            </p>
            <p className="mt-1.5 text-sm text-[#707070]">
              Every image contributes to a longitudinal record—from initial
              wound boundary to observed healing.
            </p>
          </div>
        </motion.div>

        {/* Chapter 04: WoundTrack Edge Platform Epilogue */}
        <motion.div
          style={{ opacity: t4Opacity }}
          aria-hidden={activeChapter !== 4}
          className={`absolute inset-0 flex items-center bg-[#F8F7F4]/95 pt-11 ${
            activeChapter === 4 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">
            <div className="mx-auto max-w-2xl rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-7 text-center shadow-[0_8px_24px_rgba(36,36,36,0.06)] sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-3 py-1 text-xs font-medium text-[#242424]">
                <ShieldCheck size={13} className="text-[#78836B]" />
                <span>WoundTrack Edge · Research Prototype</span>
              </div>
              <h2 className="font-editorial mt-4 text-3xl font-semibold text-[#242424] sm:text-5xl">
                Observe. Analyse. Monitor.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#707070] sm:text-base">
                An AI-assisted research platform for longitudinal wound-image
                observation, segmentation and healing-status classification.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#350D18] px-5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#4A1423]"
                >
                  <span>Launch Platform</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="#product-preview"
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#242424] hover:border-[#B85E46]"
                >
                  Explore Preview
                </a>
                <a
                  href="#technology"
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[#E9E5DF] bg-[#F8F7F4] px-5 text-sm font-semibold text-[#350D18] hover:border-[#B85E46]"
                >
                  Explore Technology
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Scroll Cue + Skip Control */}
        <div className="pointer-events-auto absolute bottom-4 right-4 z-30 flex items-center gap-2.5 md:bottom-6 md:right-6">
          {activeChapter < 4 && (
            <span className="hidden items-center gap-1.5 rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-3 py-1 text-[11px] font-medium text-[#707070] sm:inline-flex">
              <span>Scroll to enter</span>
              <ArrowDown size={12} />
            </span>
          )}
          <a
            href="#about"
            className="rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-3 py-1 text-[11px] font-semibold text-[#350D18] hover:border-[#B85E46]"
          >
            {activeChapter < 4 ? "Skip intro ↓" : "Continue below ↓"}
          </a>
        </div>
      </div>
    </section>
  );
}
