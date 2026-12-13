"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Layers,
  ScanLine,
  SlidersHorizontal,
  UploadCloud,
} from "lucide-react";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

interface WorkflowStage {
  step: string;
  title: string;
  shortTitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  input: string;
  mechanism: string;
  output: string;
  route: string;
  routeLabel: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Image Upload",
    shortTitle: "Upload",
    icon: UploadCloud,
    input: "RGB photograph (JPEG, PNG, WebP, ≤ 10 MB) or browser webcam frame",
    mechanism:
      "Captures local timestamp, IANA timezone, scheduled slot, and optional 10 mm reference marker flag.",
    output: "Validated multipart observation submission tied to wound_id",
    route: "/assessment",
    routeLabel: "Open Capture Workflow",
  },
  {
    step: "02",
    title: "Image Processing",
    shortTitle: "Processing",
    icon: SlidersHorizontal,
    input: "Submitted image bytes & capture metadata",
    mechanism:
      "Validates MIME type, dimensions, and SHA-256 checksum; records immutable ImageAsset and calibration state.",
    output: "Normalized image record + explicit calibrated or uncalibrated provenance",
    route: "/analysis/demo-obs-001",
    routeLabel: "Inspect Processing View",
  },
  {
    step: "03",
    title: "AI Segmentation",
    shortTitle: "Segmentation",
    icon: Layers,
    input: "Preprocessed RGB frame",
    mechanism:
      "WoundUNet (U-Net Stage 9) predicts wound boundary mask, contour coordinates, and pixel area (or reports unavailable when no weights are loaded).",
    output: "Binary mask, pixel_area (px²), bounding box & model_run provenance",
    route: "/analysis/demo-obs-001",
    routeLabel: "View Live Analysis",
  },
  {
    step: "04",
    title: "Healing-Status Classification",
    shortTitle: "Classification",
    icon: Cpu,
    input: "Segmented region & observation metadata",
    mechanism:
      "ResNet-18 screens binary wound-vs-healthy (Lower Limb V3) alongside SurgWound healing-status attribute baseline.",
    output: "Classification label, confidence score & longitudinal state tag",
    route: "/analytics",
    routeLabel: "Review Model Scope",
  },
  {
    step: "05",
    title: "Reviewer Inspection",
    shortTitle: "Inspection",
    icon: CheckCircle2,
    input: "Original image, mask/overlay & area delta",
    mechanism:
      "Reviewer inspects Original, Outline, Overlay, and Mask views, checks marker calibration, and submits versioned decision.",
    output: "Approved, needs_retake, or flagged Review record with notes",
    route: "/review",
    routeLabel: "Open Reviewer Queue",
  },
  {
    step: "06",
    title: "Reporting",
    shortTitle: "Reporting",
    icon: FileText,
    input: "Reviewed longitudinal observations & model snapshots",
    mechanism:
      "Compiles observation summaries with calibration caveats, model versions, and non-diagnostic disclosures.",
    output: "Print-ready & exportable research summary report",
    route: "/reports",
    routeLabel: "Open Reports",
  },
];

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [comparePosition, setComparePosition] = useState(50);
  const activeStage = WORKFLOW_STAGES[activeIndex];

  return (
    <section
      id="platform"
      aria-labelledby="workflow-heading"
      className="border-b border-[#E9E5DF] bg-[#F8F7F4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
                End-to-End Pipeline
              </p>
              <h2
                id="workflow-heading"
                className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl"
              >
                Six-stage supervised observation workflow
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#707070] sm:text-base">
                Every image moves through an auditable sequence from standardized
                RGB capture to human reviewer sign-off and reporting. Select any
                stage to inspect its inputs and outputs.
              </p>
            </div>
            <Link
              href="/assessment"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#242424] transition-colors duration-150 hover:border-[#B85E46] hover:text-[#350D18]"
            >
              <span>Try Observation Upload</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Horizontal Interactive 6-Stage Diagram */}
          <div className="mt-10 rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-5 shadow-[0_6px_20px_rgba(36,36,36,0.04)] sm:p-6">
            <div
              role="tablist"
              aria-label="Workflow stages"
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const active = idx === activeIndex;
                return (
                  <div key={stage.step} className="relative flex items-stretch">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex w-full flex-col justify-between rounded-[10px] border p-4 text-left transition-all duration-150 ${
                        active
                          ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF] shadow-sm"
                          : "border-[#E9E5DF] bg-[#F8F7F4] text-[#242424] hover:border-[#B85E46] hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            active ? "text-[#F6EAE6]" : "text-[#B85E46]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <Icon
                          size={16}
                          aria-hidden="true"
                          className={
                            active ? "text-[#FFFFFF]" : "text-[#707070] group-hover:text-[#350D18]"
                          }
                        />
                      </div>
                      <p className="mt-4 text-xs font-semibold leading-snug">
                        {stage.title}
                      </p>
                    </button>

                    {/* Subtle connecting line + pulse indicator on desktop */}
                    {idx < WORKFLOW_STAGES.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none -right-3 top-1/2 z-10 hidden h-0.5 w-3 -translate-y-1/2 items-center justify-center lg:absolute lg:flex"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B85E46] workflow-connector-pulse" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Stage Detail Specification */}
            <div className="mt-5 grid gap-4 rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-5 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B85E46]">
                  Stage {activeStage.step} Specification
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#242424]">
                  {activeStage.title}
                </h3>
                <Link
                  href={activeStage.route}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#350D18] underline-offset-4 hover:underline"
                >
                  <span>{activeStage.routeLabel}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
                <div className="rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                    Input
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#242424]">
                    {activeStage.input}
                  </p>
                </div>
                <div className="rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                    Process
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#242424]">
                    {activeStage.mechanism}
                  </p>
                </div>
                <div className="rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                    Output
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#242424]">
                    {activeStage.output}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Longitudinal Image Comparison Slider */}
          <div className="mt-8 grid items-center gap-8 rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] p-5 shadow-[0_6px_20px_rgba(36,36,36,0.04)] lg:grid-cols-12 lg:p-6">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78836B]">
                <ScanLine size={14} aria-hidden="true" />
                <span>Longitudinal Visual Comparison</span>
              </div>
              <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#242424]">
                Side-by-side visit change inspection
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#707070]">
                Drag the slider to compare Day 0 baseline and Day 2 follow-up
                photographs of the same abrasion sequence. Inside the platform,
                observations are linked to a single <code className="text-[#242424]">wound_id</code>{" "}
                with synced overlay opacity and explicit calibration status.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E9E5DF] pt-4 text-xs">
                <div>
                  <dt className="text-[#707070]">Left Frame</dt>
                  <dd className="mt-0.5 font-semibold text-[#242424]">
                    Day 0 Baseline (CC BY-SA 3.0)
                  </dd>
                </div>
                <div>
                  <dt className="text-[#707070]">Right Frame</dt>
                  <dd className="mt-0.5 font-semibold text-[#242424]">
                    Day 2 Follow-up (CC BY-SA 3.0)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#1F1A18]">
                {/* Right / Underlying image: Day 2 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/clinical/wound-photography/arm-abrasion-day2.jpg"
                  alt="Day 2 clinical arm abrasion follow-up photograph"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />

                {/* Left / Clipped image: Day 0 */}
                <div
                  style={{ clipPath: `inset(0 ${100 - comparePosition}% 0 0)` }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/clinical/wound-photography/arm-abrasion-day0.jpg"
                    alt="Day 0 clinical arm abrasion baseline photograph"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Vertical divider */}
                <div
                  aria-hidden="true"
                  style={{ left: `${comparePosition}%` }}
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FFFFFF] shadow"
                >
                  <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9E5DF] bg-[#FFFFFF] text-[#350D18] shadow-sm">
                    <SlidersHorizontal size={13} />
                  </span>
                </div>

                <span className="absolute left-3 top-3 rounded-[6px] bg-[#242424]/85 px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF]">
                  Day 0 · Baseline
                </span>
                <span className="absolute right-3 top-3 rounded-[6px] bg-[#350D18]/90 px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF]">
                  Day 2 · Follow-up
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="text-xs font-medium text-[#707070]">Day 0</span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={comparePosition}
                  onChange={(e) => setComparePosition(Number(e.target.value))}
                  aria-label="Compare Day 0 baseline and Day 2 follow-up images"
                  className="h-1.5 flex-1 accent-[#B85E46]"
                />
                <span className="text-xs font-medium text-[#707070]">Day 2</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

