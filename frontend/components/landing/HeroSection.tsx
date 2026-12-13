"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Eye,
  Info,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

type VisualMode = "original" | "overlay" | "split";

export function HeroSection() {
  const [mode, setMode] = useState<VisualMode>("overlay");
  const [splitPercent, setSplitPercent] = useState(54);

  return (
    <section className="relative border-b border-[#E9E5DF] bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1240px] px-4 py-12 md:px-6 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial & Positioning Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#242424]">
              <span
                className="h-2 w-2 rounded-full bg-[#B85E46]"
                aria-hidden="true"
              />
              <span>Research Prototype · Longitudinal Wound-Image AI</span>
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85E46]">
              WoundTrack Edge
            </p>

            <h1 className="font-editorial mt-2 text-4xl font-semibold leading-[1.1] tracking-tight text-[#242424] sm:text-5xl lg:text-[3.35rem]">
              Observe. Analyse. Monitor.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#707070] sm:text-lg">
              An AI-assisted research platform for longitudinal wound-image
              observation, segmentation and healing-status classification.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="#product-preview"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[8px] bg-[#350D18] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#4A1423]"
              >
                <span>Explore Platform</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="#technology"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#242424] transition-colors duration-150 hover:border-[#B85E46] hover:text-[#350D18]"
              >
                <span>Explore Technology</span>
              </a>
            </div>

            {/* Honest Research Scope Notice */}
            <div
              role="note"
              className="mt-7 flex items-start gap-2.5 rounded-[10px] border border-[#E9E5DF] bg-[#FFFFFF] p-3.5 text-xs leading-relaxed text-[#707070]"
            >
              <Info
                size={15}
                className="mt-0.5 shrink-0 text-[#B85E46]"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#242424]">
                  Research &amp; Engineering Prototype:
                </strong>{" "}
                Not clinically validated or cleared for diagnosis. Physical area
                (<code className="text-[#242424]">cm²</code>) is reported only
                when calibration provenance is verified; uncalibrated captures
                remain in pixels (<code className="text-[#242424]">px²</code>).
              </span>
            </div>

            {/* Subtle Key Technical Identifiers */}
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E9E5DF] pt-5">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-[#707070]">
                  Segmentation
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#242424]">
                  WoundUNet
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-[#707070]">
                  Classification
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#242424]">
                  SurgWound / ResNet-18
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-[#707070]">
                  Architecture
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#242424]">
                  FastAPI · Next.js
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Product Visual Column */}
          <div className="lg:col-span-6">
            <div className="rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-4 shadow-[0_6px_24px_rgba(36,36,36,0.06)] sm:p-5">
              {/* Visual Header */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                    Product Visual · Demonstration Sample
                  </p>
                  <h2 className="text-sm font-semibold text-[#242424]">
                    Arm Abrasion (Day 0) · Boundary Inspection
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-semibold text-[#350D18]">
                  <ShieldCheck size={13} className="text-[#78836B]" aria-hidden="true" />
                  Research Prototype
                </span>
              </div>

              {/* View Mode Switcher */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Hero demonstration image mode"
                  className="inline-flex rounded-[8px] border border-[#E9E5DF] bg-[#F8F7F4] p-1"
                >
                  {(
                    [
                      { id: "original", label: "Original RGB", icon: Eye },
                      { id: "overlay", label: "Illustrative Overlay", icon: Layers },
                      { id: "split", label: "Split Compare", icon: SlidersHorizontal },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(item.id)}
                        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition-colors duration-150 ${
                          active
                            ? "bg-[#FFFFFF] font-semibold text-[#242424] shadow-xs"
                            : "text-[#707070] hover:text-[#242424]"
                        }`}
                      >
                        <Icon size={13} aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-medium text-[#707070]">
                  Wikimedia CC BY-SA 3.0
                </span>
              </div>

              {/* Main Authentic Image + Illustrative Segmentation Layer */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#1F1A18]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/clinical/wound-photography/arm-abrasion-day0.jpg"
                  alt="Authentic open-license clinical arm abrasion photograph used as a research demonstration sample"
                  className="h-full w-full object-cover"
                />

                {/* Illustrative Segmentation Overlay Layer (explicitly labelled demonstration) */}
                {(mode === "overlay" || mode === "split") && (
                  <svg
                    viewBox="0 0 640 400"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    style={
                      mode === "split"
                        ? { clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }
                        : undefined
                    }
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Subtle bounding box */}
                    <rect
                      x="212"
                      y="108"
                      width="216"
                      height="172"
                      rx="4"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                      strokeWidth="1.25"
                      strokeDasharray="5 4"
                    />
                    {/* Illustrative segmentation contour */}
                    <path
                      d="M 244 148 C 276 118, 344 114, 382 146 C 414 172, 412 224, 376 250 C 336 276, 266 266, 238 228 C 222 204, 224 168, 244 148 Z"
                      fill="#B85E46"
                      fillOpacity="0.34"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x="218"
                      y="102"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="600"
                    >
                      Illustrative Region Overlay (Demo)
                    </text>
                  </svg>
                )}

                {mode === "split" && (
                  <div
                    aria-hidden="true"
                    style={{ left: `${splitPercent}%` }}
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FFFFFF] shadow"
                  />
                )}

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-[6px] bg-[#242424]/85 px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF]">
                    {mode === "original"
                      ? "Original RGB Sample"
                      : "Illustrative Overlay — Not Live Patient Analysis"}
                  </span>
                  <span className="rounded-[6px] bg-[#350D18]/90 px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF]">
                    Prototype UI
                  </span>
                </div>
              </div>

              {mode === "split" && (
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-[11px] font-medium text-[#707070]">
                    Overlay
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label="Split comparison slider between overlay and original"
                    className="h-1.5 flex-1 accent-[#B85E46]"
                  />
                  <span className="text-[11px] font-medium text-[#707070]">
                    Original
                  </span>
                </div>
              )}

              {/* Analysis & Model Information Grid */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#707070]">
                    <Cpu size={13} className="text-[#B85E46]" aria-hidden="true" />
                    <span>Model Pipeline</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#242424]">
                    WoundUNet + ResNet-18
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#707070]">
                    Stage 9 baseline config
                  </p>
                </div>

                <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-3">
                  <p className="text-[11px] font-medium text-[#707070]">
                    Area Provenance
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#242424]">
                    Calibration-gated
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#707070]">
                    px² default · 10 mm marker
                  </p>
                </div>

                <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-3">
                  <p className="text-[11px] font-medium text-[#707070]">
                    Review Gate
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#242424]">
                    Human sign-off required
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#707070]">
                    Non-diagnostic prototype
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

