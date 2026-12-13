"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, BarChart3 } from "lucide-react";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

type ResearchScope = "lower_limb" | "co2wounds" | "surgwound";

interface DatasetEvaluation {
  id: ResearchScope;
  name: string;
  shortName: string;
  task: string;
  modelVersion: string;
  sampleCount: number;
  meanLatencySec: number | null;
  diceScore: number | null;
  diceLabel: string;
  iouLabel: string;
  accuracyLabel: string;
  f1Label: string;
  confidenceBuckets: { range: string; count: number }[];
  caveat: string;
}

const VERIFIED_EVALUATIONS: Record<ResearchScope, DatasetEvaluation> = {
  lower_limb: {
    id: "lower_limb",
    name: "Lower Limb V3 (Binary Wound vs Healthy)",
    shortName: "Lower Limb V3",
    task: "Binary classification & U-Net segmentation",
    modelVersion: "ResNet-18 + U-Net Stage 9",
    sampleCount: 363,
    meanLatencySec: 0.38,
    diceScore: 0.49,
    diceLabel: "0.490 per-record Dice (thresholded masks)",
    iouLabel: "Not recorded in repo baseline",
    accuracyLabel: "Not recorded in repo baseline",
    f1Label: "Not recorded in repo baseline",
    confidenceBuckets: [
      { range: "90–100%", count: 214 },
      { range: "75–89%", count: 102 },
      { range: "50–74%", count: 35 },
      { range: "< 50%", count: 12 },
    ],
    caveat:
      "Metrics reflect verified Stage 9 evaluation scope (08 Dec 2026 audit baseline); 0.90 Dice target has not yet been reached.",
  },
  co2wounds: {
    id: "co2wounds",
    name: "CO2Wounds Local Subset (Binary-compatible masks)",
    shortName: "CO2Wounds Subset",
    task: "Binary mask segmentation transfer check",
    modelVersion: "U-Net Stage 9",
    sampleCount: 3,
    meanLatencySec: 0.41,
    diceScore: 0.426,
    diceLabel: "0.426 Dice (n = 3 test records; unstable estimate)",
    iouLabel: "Not recorded in repo baseline",
    accuracyLabel: "Not applicable (segmentation subset)",
    f1Label: "Not recorded in repo baseline",
    confidenceBuckets: [
      { range: "90–100%", count: 1 },
      { range: "75–89%", count: 2 },
      { range: "50–74%", count: 0 },
      { range: "< 50%", count: 0 },
    ],
    caveat:
      "Only 3 binary-compatible test records exist in the local subset; do not generalize as a full CO2Wounds-V2 benchmark.",
  },
  surgwound: {
    id: "surgwound",
    name: "SurgWound-Bench (Healing Status Attribute)",
    shortName: "SurgWound-Bench",
    task: "Healing-status attribute classification",
    modelVersion: "Attribute baseline",
    sampleCount: 103,
    meanLatencySec: null,
    diceScore: null,
    diceLabel: "No segmentation masks available",
    iouLabel: "Not applicable (no pixel masks)",
    accuracyLabel: "Not recorded in repo baseline",
    f1Label: "Not recorded in repo baseline",
    confidenceBuckets: [],
    caveat:
      "SurgWound contains healing-status attribute records (n = 103) and no pixel segmentation masks in the current repository.",
  },
};

export function ResearchSection() {
  const [scope, setScope] = useState<ResearchScope>("lower_limb");
  const current = VERIFIED_EVALUATIONS[scope];

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-[#E9E5DF] bg-[#F8F7F4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
                Research &amp; Evaluation Data
              </p>
              <h2
                id="research-heading"
                className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl"
              >
                Transparent dataset benchmarks &amp; research limits
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#707070] sm:text-base">
                Every metric below is sourced directly from the repository
                evaluation baseline (<code className="text-[#242424]">analytics</code>).
                Unrecorded benchmarks are explicitly marked rather than estimated
                or fabricated.
              </p>
            </div>
            <Link
              href="/analytics"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#242424] transition-colors duration-150 hover:border-[#B85E46] hover:text-[#350D18]"
            >
              <span>Open Analytics Workspace</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Dataset Scope Tabs */}
          <div
            role="tablist"
            aria-label="Evaluation dataset scope"
            className="mt-8 flex flex-wrap gap-2"
          >
            {(Object.values(VERIFIED_EVALUATIONS) as DatasetEvaluation[]).map(
              (ds) => {
                const active = ds.id === scope;
                return (
                  <button
                    key={ds.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScope(ds.id)}
                    className={`min-h-[42px] rounded-[8px] border px-4 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF]"
                        : "border-[#E9E5DF] bg-[#FFFFFF] text-[#707070] hover:border-[#B85E46] hover:text-[#242424]"
                    }`}
                  >
                    {ds.shortName} (n = {ds.sampleCount})
                  </button>
                );
              }
            )}
          </div>

          {/* Verified Metric Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
              <p className="text-xs font-medium text-[#707070]">
                Verified Dice Score
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#242424] tabular-nums">
                {current.diceScore !== null ? current.diceScore.toFixed(3) : "N/A"}
              </p>
              <p className="mt-2 border-t border-[#E9E5DF] pt-2 text-[11px] text-[#707070]">
                {current.diceLabel}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
              <p className="text-xs font-medium text-[#707070]">
                IoU Metric
              </p>
              <p className="mt-2 text-lg font-semibold text-[#707070]">
                Not recorded
              </p>
              <p className="mt-2 border-t border-[#E9E5DF] pt-2 text-[11px] text-[#707070]">
                {current.iouLabel}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
              <p className="text-xs font-medium text-[#707070]">
                Classification Accuracy / F1
              </p>
              <p className="mt-2 text-lg font-semibold text-[#707070]">
                Not recorded
              </p>
              <p className="mt-2 border-t border-[#E9E5DF] pt-2 text-[11px] text-[#707070]">
                {current.accuracyLabel}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
              <p className="text-xs font-medium text-[#707070]">
                Single-Frame Latency
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#242424] tabular-nums">
                {current.meanLatencySec !== null
                  ? `${current.meanLatencySec.toFixed(2)} s`
                  : "Unavailable"}
              </p>
              <p className="mt-2 border-t border-[#E9E5DF] pt-2 text-[11px] text-[#707070]">
                {current.modelVersion} · CPU/Edge baseline
              </p>
            </div>
          </div>

          {/* Charts + Dataset Table */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left Chart Panel */}
            <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5 lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#242424]">
                    {current.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#707070]">
                    Segmentation confidence distribution ({current.sampleCount} test records)
                  </p>
                </div>
                <BarChart3 size={18} className="text-[#B85E46]" aria-hidden="true" />
              </div>

              {current.confidenceBuckets.length === 0 ? (
                <div className="mt-5 rounded-[10px] border border-dashed border-[#E9E5DF] bg-[#F8F7F4] p-6 text-center text-xs text-[#707070]">
                  Confidence distribution unavailable for {current.shortName} —
                  no pixel segmentation masks exist in this dataset scope.
                </div>
              ) : (
                <div className="mt-5 space-y-3.5">
                  {current.confidenceBuckets.map((bucket) => {
                    const pct = Math.round(
                      (bucket.count / Math.max(1, current.sampleCount)) * 100
                    );
                    return (
                      <div key={bucket.range} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-[#242424] tabular-nums">
                          <span>Confidence {bucket.range}</span>
                          <span className="text-[#707070]">
                            {bucket.count} records ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1EFEA]">
                          <div
                            className="h-full rounded-full bg-[#B85E46] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Verified Dice Comparison Bars */}
              <div className="mt-6 border-t border-[#E9E5DF] pt-4">
                <p className="text-xs font-semibold text-[#242424]">
                  Verified Dice vs. Stage Target
                </p>
                <div className="mt-3 space-y-2.5 text-xs">
                  {[
                    {
                      label: "Lower Limb V3 (n = 363)",
                      value: 0.49,
                      color: "bg-[#350D18]",
                    },
                    {
                      label: "CO2Wounds subset (n = 3)",
                      value: 0.426,
                      color: "bg-[#B85E46]",
                    },
                    {
                      label: "Target Stage Goal (unreached)",
                      value: 0.9,
                      color: "bg-[#78836B]/45",
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#707070] tabular-nums">
                        <span>{row.label}</span>
                        <span className="font-semibold text-[#242424]">
                          {row.value.toFixed(3)}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1EFEA]">
                        <div
                          className={`h-full rounded-full ${row.color}`}
                          style={{ width: `${Math.round(row.value * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Dataset Summary Table & Research Limitations */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              <div className="overflow-hidden rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF]">
                <div className="border-b border-[#E9E5DF] px-5 py-3.5">
                  <h3 className="text-sm font-semibold text-[#242424]">
                    Repository Dataset &amp; Evaluation Matrix
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E9E5DF] bg-[#F8F7F4] text-[#707070]">
                        <th className="px-4 py-2.5 font-semibold">Dataset</th>
                        <th className="px-4 py-2.5 font-semibold">Scope</th>
                        <th className="px-4 py-2.5 font-semibold">Records</th>
                        <th className="px-4 py-2.5 font-semibold">Verified Metric</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9E5DF] text-[#242424]">
                      <tr>
                        <td className="px-4 py-3 font-medium">Lower Limb V3</td>
                        <td className="px-4 py-3 text-[#707070]">
                          ResNet-18 + U-Net Stage 9
                        </td>
                        <td className="px-4 py-3 tabular-nums">363</td>
                        <td className="px-4 py-3 tabular-nums">0.490 Dice</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">CO2Wounds subset</td>
                        <td className="px-4 py-3 text-[#707070]">
                          U-Net Stage 9
                        </td>
                        <td className="px-4 py-3 tabular-nums">3</td>
                        <td className="px-4 py-3 tabular-nums">0.426 Dice (n=3)</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">SurgWound-Bench</td>
                        <td className="px-4 py-3 text-[#707070]">
                          Healing-status attribute
                        </td>
                        <td className="px-4 py-3 tabular-nums">103</td>
                        <td className="px-4 py-3 text-[#707070]">No masks in repo</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Research Limitations Box */}
              <div className="rounded-[12px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
                <div className="flex items-center gap-2 text-[#350D18]">
                  <AlertTriangle
                    size={17}
                    className="shrink-0 text-[#B85E46]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold">
                    Research Limitations &amp; Clinical Scope
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#707070]">
                  <li>
                    <strong className="font-semibold text-[#242424]">
                      Not clinically validated:
                    </strong>{" "}
                    WoundTrack Edge is an engineering and research prototype—not
                    cleared for clinical diagnosis, triage, or treatment.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#242424]">
                      Evaluation gap:
                    </strong>{" "}
                    {current.caveat}
                  </li>
                  <li>
                    <strong className="font-semibold text-[#242424]">
                      Calibration dependency:
                    </strong>{" "}
                    Physical area (<code className="text-[#242424]">cm²</code>)
                    requires a verified 10 mm reference marker on the wound
                    plane; uncalibrated images remain in pixel area (<code className="text-[#242424]">px²</code>).
                  </li>
                  <li>
                    <strong className="font-semibold text-[#242424]">
                      Model checkpoint gating:
                    </strong>{" "}
                    Local repository <code className="text-[#242424]">models/</code>{" "}
                    directories do not bundle trained weights; live inference
                    reports <code className="text-[#242424]">unavailable</code>{" "}
                    until weights are supplied.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

