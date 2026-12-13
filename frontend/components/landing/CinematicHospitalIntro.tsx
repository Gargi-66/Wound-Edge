"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  CheckSquare,
  Cpu,
  GitCompare,
  Layers,
  ShieldCheck,
} from "lucide-react";

const CHAPTERS = [
  { id: "00", label: "Exterior", progress: 0.04 },
  { id: "01", label: "Corridor", progress: 0.21 },
  { id: "02", label: "Patient Room", progress: 0.36 },
  { id: "03", label: "Hand Focus", progress: 0.50 },
  { id: "04", label: "Boundary", progress: 0.64 },
  { id: "05", label: "Trajectory", progress: 0.78 },
  { id: "06", label: "Platform", progress: 0.94 },
] as const;

const PLATFORM_PILLARS = [
  { icon: Camera, label: "Image Observation" },
  { icon: Layers, label: "AI Segmentation" },
  { icon: Cpu, label: "Healing Classification" },
  { icon: GitCompare, label: "Longitudinal Monitoring" },
  { icon: CheckSquare, label: "Reviewer Inspection" },
] as const;

function ReducedMotionIntro() {
  return (
    <section
      aria-label="WoundTrack Edge hospital introduction"
      className="border-b border-[#E9E5DF] bg-[#F8F7F4]"
    >
      <div className="mx-auto max-w-[1240px] space-y-10 px-4 py-12 md:px-6 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
              WoundTrack Edge
            </p>
            <h1 className="font-editorial mt-2 text-4xl font-semibold leading-tight tracking-tight text-[#242424] sm:text-5xl">
              Every observation tells a story.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#707070]">
              Advancing wound monitoring through intelligent research.
              Monitoring requires more than a single observation—every image
              contributes to a longitudinal record.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#350D18] px-5 text-sm font-semibold text-[#FFFFFF]"
              >
                <span>Launch Platform</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href="#technology"
                className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#242424]"
              >
                Explore Technology
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {[
              {
                src: "/assets/hospital-journey/scene-1-exterior.jpg",
                alt: "Contemporary sunlit hospital exterior",
                label: "00 · Hospital Exterior",
              },
              {
                src: "/assets/hospital-journey/scene-2-corridor.jpg",
                alt: "Sunlit hospital reception and clean corridor",
                label: "01 · Hospital Corridor",
              },
              {
                src: "/assets/hospital-journey/scene-3-patient-room.jpg",
                alt: "Modern sunlit patient room with anonymous resting hand",
                label: "02 · Patient Room",
              },
              {
                src: "/assets/hospital-journey/scene-4-hand-focus.jpg",
                alt: "Close-up of clean bandaged hand resting on hospital linen",
                label: "03 · Longitudinal Record",
              },
            ].map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#FFFFFF]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-[11px] font-medium text-[#707070]">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CinematicHospitalIntro() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth damped camera progress (mirrors a 0.08 lerp camera contract)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest < 0.14) setActiveChapter(0);
    else if (latest < 0.28) setActiveChapter(1);
    else if (latest < 0.43) setActiveChapter(2);
    else if (latest < 0.58) setActiveChapter(3);
    else if (latest < 0.74) setActiveChapter(4);
    else if (latest < 0.88) setActiveChapter(5);
    else setActiveChapter(6);
  });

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

  // Chapter 00 — Hospital Exterior & Portal Entry (0.00 -> 0.16)
  const c0Opacity = useTransform(smoothProgress, [0, 0.11, 0.17], [1, 1, 0]);
  const c0Scale = useTransform(smoothProgress, [0, 0.17], [1, 1.18]);
  const c0PortalScale = useTransform(smoothProgress, [0.02, 0.16], [0.96, 1.1]);
  const c0TextY = useTransform(smoothProgress, [0, 0.15], [0, -24]);

  // Chapter 01 — Hospital Corridor (0.12 -> 0.31)
  const c1Opacity = useTransform(
    smoothProgress,
    [0.12, 0.17, 0.26, 0.31],
    [0, 1, 1, 0]
  );
  const c1Scale = useTransform(smoothProgress, [0.12, 0.31], [1.02, 1.2]);

  // Chapter 02 — Patient Room (0.26 -> 0.46)
  const c2Opacity = useTransform(
    smoothProgress,
    [0.26, 0.31, 0.4, 0.46],
    [0, 1, 1, 0]
  );
  const c2Scale = useTransform(smoothProgress, [0.26, 0.46], [1, 1.15]);

  // Chapter 03 — Focus on Bandaged Hand + Dot-Matrix Transition (0.40 -> 0.61)
  const c3Opacity = useTransform(
    smoothProgress,
    [0.4, 0.45, 0.55, 0.61],
    [0, 1, 1, 0]
  );
  const c3Scale = useTransform(smoothProgress, [0.4, 0.61], [1, 1.16]);
  const c3GridOpacity = useTransform(
    smoothProgress,
    [0.45, 0.52, 0.6],
    [0, 0.85, 0.3]
  );

  // Chapter 04 — Boundary & Calibration Layer (0.55 -> 0.76)
  const c4Opacity = useTransform(
    smoothProgress,
    [0.55, 0.61, 0.71, 0.76],
    [0, 1, 1, 0]
  );
  const c4ArcProgress = useTransform(smoothProgress, [0.58, 0.68], [0, 1]);

  // Chapter 05 — Longitudinal Trajectory Day 0 -> Day 2 (0.71 -> 0.90)
  const c5Opacity = useTransform(
    smoothProgress,
    [0.71, 0.76, 0.85, 0.9],
    [0, 1, 1, 0]
  );
  const c5LineProgress = useTransform(smoothProgress, [0.74, 0.84], [0, 1]);

  // Chapter 06 — Platform Epilogue (0.85 -> 1.00)
  const c6Opacity = useTransform(smoothProgress, [0.85, 0.92, 1], [0, 1, 1]);
  const c6Y = useTransform(smoothProgress, [0.85, 0.93], [24, 0]);

  if (prefersReducedMotion) {
    return <ReducedMotionIntro />;
  }

  const isDarkStage = activeChapter < 4;
  const currentMeta = CHAPTERS[activeChapter];

  return (
    <section
      ref={containerRef}
      aria-label="WoundTrack Edge hospital wound-recovery journey"
      className="relative h-[560vh] border-b border-[#E9E5DF] bg-[#F8F7F4]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#1D1816]">
        {/* TOP CHAPTER PROGRESS TRACK (00 -> 06) */}
        <div
          className={`absolute inset-x-0 top-0 z-30 border-b transition-colors duration-300 ${
            isDarkStage
              ? "border-[#FFFFFF]/15 bg-[#1D1816]/45 text-[#FFFFFF] backdrop-blur-xs"
              : "border-[#E9E5DF] bg-[#F8F7F4]/90 text-[#242424] backdrop-blur-xs"
          }`}
        >
          <div className="mx-auto flex h-11 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6">
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] opacity-85 sm:inline">
              Recovery Journey
            </span>

            {/* Horizontal Chapter Nodes */}
            <div
              role="navigation"
              aria-label="Story chapters"
              className="flex flex-1 items-center justify-center gap-1.5 sm:max-w-md sm:gap-2.5"
            >
              {CHAPTERS.map((ch, idx) => {
                const active = idx === activeChapter;
                const passed = idx < activeChapter;
                return (
                  <React.Fragment key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(ch.progress)}
                      aria-label={`Jump to chapter ${ch.id}: ${ch.label}`}
                      aria-current={active ? "step" : undefined}
                      className={`group flex items-center gap-1 rounded-full px-1.5 py-1 text-[10px] font-mono transition-colors ${
                        active
                          ? "bg-[#B85E46] font-semibold text-[#FFFFFF]"
                          : passed
                          ? isDarkStage
                            ? "text-[#FFFFFF]/85 hover:text-[#FFFFFF]"
                            : "text-[#350D18] hover:text-[#B85E46]"
                          : isDarkStage
                          ? "text-[#FFFFFF]/45 hover:text-[#FFFFFF]/80"
                          : "text-[#707070] hover:text-[#242424]"
                      }`}
                    >
                      <span>{ch.id}</span>
                    </button>
                    {idx < CHAPTERS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`hidden h-px flex-1 sm:block ${
                          passed
                            ? "bg-[#B85E46]"
                            : isDarkStage
                            ? "bg-[#FFFFFF]/20"
                            : "bg-[#E9E5DF]"
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <span className="font-mono text-[11px] font-medium opacity-90">
              {currentMeta.id} · {currentMeta.label}
            </span>
          </div>
        </div>

        {/* CHAPTER 00 — HOSPITAL EXTERIOR (PORTAL ENTRY) */}
        <motion.div
          style={{ opacity: c0Opacity }}
          aria-hidden={activeChapter !== 0}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            style={{ scale: c0Scale }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hospital-journey/scene-1-exterior.jpg"
              alt="Contemporary hospital architecture in warm morning sunlight"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1816]/80 via-[#1D1816]/30 to-[#1D1816]/25" />

          {/* Subtle architectural portal framing */}
          <motion.div
            style={{ scale: c0PortalScale }}
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center p-10"
          >
            <div className="h-44 w-72 rounded-[12px] border border-[#FFFFFF]/20 sm:h-64 sm:w-[28rem]" />
          </motion.div>

          <motion.div
            style={{ y: c0TextY }}
            className="absolute inset-0 mx-auto flex max-w-[1240px] flex-col justify-end px-4 pb-16 md:px-6 lg:pb-20"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EAE6]">
                WoundTrack Edge
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
                Every observation tells a story.
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F8F7F4]/90 sm:text-base">
                Advancing wound monitoring through intelligent research.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* CHAPTER 01 — ENTERING THE HOSPITAL CORRIDOR */}
        <motion.div
          style={{ opacity: c1Opacity }}
          aria-hidden={activeChapter !== 1}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            style={{ scale: c1Scale }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hospital-journey/scene-2-corridor.jpg"
              alt="Sunlit hospital reception and clean architectural corridor"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1816]/75 via-[#1D1816]/20 to-[#1D1816]/20" />

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-16 md:px-6 lg:pb-20">
            <div className="max-w-xl rounded-[12px] border border-[#FFFFFF]/15 bg-[#1D1816]/55 p-5 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6EAE6]">
                01 · Clinical Continuity
              </p>
              <p className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#FFFFFF] sm:text-3xl">
                From reception to bedside, structured visual records begin with
                consistent framing.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER 02 — PATIENT ROOM */}
        <motion.div
          style={{ opacity: c2Opacity }}
          aria-hidden={activeChapter !== 2}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            style={{ scale: c2Scale }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hospital-journey/scene-3-patient-room.jpg"
              alt="Modern sunlit hospital room focusing on an anonymous patient's bandaged hand"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1816]/75 via-[#1D1816]/20 to-[#1D1816]/20" />

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-16 md:px-6 lg:pb-20">
            <div className="max-w-xl rounded-[12px] border border-[#FFFFFF]/15 bg-[#1D1816]/55 p-5 backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6EAE6]">
                02 · Bedside Observation
              </p>
              <p className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#FFFFFF] sm:text-3xl">
                Anonymous, standardized documentation centered on the care site.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER 03 — FOCUS ON THE HAND + DOT-MATRIX TRANSITION */}
        <motion.div
          style={{ opacity: c3Opacity }}
          aria-hidden={activeChapter !== 3}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            style={{ scale: c3Scale }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hospital-journey/scene-4-hand-focus.jpg"
              alt="Close-up of anonymous patient's resting bandaged hand on cream hospital linen"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1816]/85 via-[#1D1816]/35 to-[#1D1816]/25" />

          {/* Subtle Dot-Matrix / Scanline Transition Grid */}
          <motion.div
            style={{ opacity: c3GridOpacity }}
            aria-hidden="true"
            className="absolute inset-0"
          >
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="analyticalDotGrid"
                  width="22"
                  height="22"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#F6EAE6" fillOpacity="0.28" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#analyticalDotGrid)" />
            </svg>
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1240px] px-4 pb-16 md:px-6 lg:pb-20">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6EAE6]">
                03 · From Snapshot to Sequence
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl">
                Monitoring requires more than a single observation.
              </h2>
              <p className="mt-3 text-base font-medium text-[#F8F7F4]/90 sm:text-lg">
                Every image contributes to a longitudinal record.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER 04 — BOUNDARY & CALIBRATION LAYER (CONCENTRIC ARCS) */}
        <motion.div
          style={{ opacity: c4Opacity }}
          aria-hidden={activeChapter !== 4}
          className="pointer-events-none absolute inset-0 flex items-center bg-[#F8F7F4] pt-11"
        >
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 md:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
                04 · Boundary &amp; Calibration Layer
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#242424] sm:text-4xl">
                Structured segmentation, grounded in calibration.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#707070] sm:text-base">
                WoundUNet isolates the wound boundary and pixel area (
                <code className="text-[#242424]">px²</code>), while physical{" "}
                <code className="text-[#242424]">cm²</code> values are unlocked
                only when a 10 mm fiducial reference marker is verified.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(36,36,36,0.06)]">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#242424]">
                    Illustrative Segmentation Arcs · CC BY-SA 3.0 Sample
                  </span>
                  <span className="rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-2.5 py-0.5 text-[11px] font-medium text-[#350D18]">
                    Demo Overlay
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#1F1A18]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/clinical/wound-photography/arm-abrasion-day0.jpg"
                    alt="Clinical arm abrasion sample with illustrative segmentation contour and concentric calibration arcs"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <svg
                    viewBox="0 0 640 400"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                  >
                    {/* Concentric measurement arcs inspired by surface physics visualization */}
                    <motion.circle
                      cx="316"
                      cy="192"
                      r="96"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      style={{ pathLength: c4ArcProgress }}
                    />
                    <motion.circle
                      cx="316"
                      cy="192"
                      r="128"
                      fill="none"
                      stroke="#B85E46"
                      strokeOpacity="0.6"
                      strokeWidth="1.25"
                      style={{ pathLength: c4ArcProgress }}
                    />
                    <motion.path
                      d="M 244 148 C 276 118, 344 114, 382 146 C 414 172, 412 224, 376 250 C 336 276, 266 266, 238 228 C 222 204, 224 168, 244 148 Z"
                      fill="#B85E46"
                      fillOpacity="0.32"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      style={{ pathLength: c4ArcProgress }}
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER 05 — LONGITUDINAL TRAJECTORY (DAY 0 -> DAY 2) */}
        <motion.div
          style={{ opacity: c5Opacity }}
          aria-hidden={activeChapter !== 5}
          className="pointer-events-none absolute inset-0 flex items-center bg-[#F8F7F4] pt-11"
        >
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 md:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="grid gap-4 rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(36,36,36,0.06)] sm:grid-cols-2">
                <figure className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4]">
                  <div className="aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/clinical/wound-photography/arm-abrasion-day0.jpg"
                      alt="Day 0 baseline clinical arm abrasion photograph"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex justify-between px-3 py-2 text-xs">
                    <span className="font-semibold text-[#242424]">
                      Day 0 · Baseline
                    </span>
                    <span className="text-[#707070]">CC BY-SA 3.0</span>
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4]">
                  <div className="aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/clinical/wound-photography/arm-abrasion-day2.jpg"
                      alt="Day 2 follow-up clinical arm abrasion photograph"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex justify-between px-3 py-2 text-xs">
                    <span className="font-semibold text-[#350D18]">
                      Day 2 · Follow-up
                    </span>
                    <span className="text-[#707070]">CC BY-SA 3.0</span>
                  </figcaption>
                </figure>

                {/* Animated trajectory curve */}
                <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-3 sm:col-span-2">
                  <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-[#707070]">
                    <span>Illustrative Longitudinal Trend</span>
                    <span className="text-[#350D18]">
                      SurgWound / ResNet-18 + WoundUNet
                    </span>
                  </div>
                  <svg viewBox="0 0 480 64" className="h-12 w-full" aria-hidden="true">
                    <line
                      x1="12"
                      y1="52"
                      x2="468"
                      y2="52"
                      stroke="#E9E5DF"
                      strokeWidth="1"
                    />
                    <motion.path
                      d="M 16 14 C 120 18, 220 28, 340 38 C 390 42, 430 45, 464 47"
                      fill="none"
                      stroke="#B85E46"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{ pathLength: c5LineProgress }}
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78836B]">
                05 · Longitudinal Trajectory
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#242424] sm:text-4xl">
                Linked visits turn isolated photos into measurable progress.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#707070] sm:text-base">
                Each follow-up observation is tied to the same{" "}
                <code className="text-[#242424]">wound_id</code> with timezone-aware
                timestamps, allowing reviewers to inspect area change and
                healing-status attributes side by side.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CHAPTER 06 — EPILOGUE: INTRODUCE WOUNDTRACK EDGE PLATFORM */}
        <motion.div
          style={{ opacity: c6Opacity, y: c6Y }}
          aria-hidden={activeChapter !== 6}
          className={`absolute inset-0 flex items-center bg-[#F8F7F4] pt-11 ${
            activeChapter === 6 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto w-full max-w-[1240px] px-4 py-8 md:px-6">
            <div className="mx-auto max-w-3xl rounded-[16px] border border-[#E9E5DF] bg-[#FFFFFF] p-7 text-center shadow-[0_10px_28px_rgba(36,36,36,0.06)] sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-3.5 py-1 text-xs font-medium text-[#242424]">
                <ShieldCheck
                  size={13}
                  className="text-[#78836B]"
                  aria-hidden="true"
                />
                <span>06 · Epilogue · Research Prototype</span>
              </div>

              <h2 className="font-editorial mt-5 text-3xl font-semibold leading-[1.12] tracking-tight text-[#242424] sm:text-5xl">
                Observe. Analyse. Monitor.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#707070] sm:text-base">
                This is what we structure—connecting standardized bedside
                photography, AI-assisted segmentation, healing-status
                classification, longitudinal monitoring, and human reviewer
                inspection.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {PLATFORM_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#242424]"
                    >
                      <Icon
                        size={13}
                        className="text-[#B85E46]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#350D18] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#4A1423]"
                >
                  <span>Launch Platform</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href="#product-preview"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-6 text-sm font-semibold text-[#242424] transition-colors hover:border-[#B85E46]"
                >
                  Explore Preview
                </a>
                <a
                  href="#technology"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-6 text-sm font-semibold text-[#350D18] transition-colors hover:border-[#B85E46]"
                >
                  Explore Technology
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Scroll Cue + Skip Control */}
        <div className="pointer-events-auto absolute bottom-4 right-4 z-30 flex items-center gap-3 md:bottom-6 md:right-6">
          {activeChapter < 6 && (
            <span className="hidden items-center gap-1.5 rounded-full bg-[#1D1816]/65 px-3 py-1 text-[11px] font-medium text-[#F8F7F4] backdrop-blur-xs sm:inline-flex">
              <span>Scroll to explore</span>
              <ArrowDown size={12} aria-hidden="true" />
            </span>
          )}
          <a
            href="#about"
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
              isDarkStage
                ? "border-[#FFFFFF]/25 bg-[#1D1816]/60 text-[#FFFFFF] hover:bg-[#1D1816]/85"
                : "border-[#E9E5DF] bg-[#FFFFFF] text-[#350D18] hover:border-[#B85E46]"
            }`}
          >
            {activeChapter < 6 ? "Skip intro ↓" : "Continue below ↓"}
          </a>
        </div>
      </div>
    </section>
  );
}
