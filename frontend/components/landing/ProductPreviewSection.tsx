"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Camera,
  CheckSquare,
  FileText,
  GitCompare,
  Images,
  LayoutDashboard,
  Printer,
  Settings,
  Users,
} from "lucide-react";
import { BandageMark } from "@/components/layout/AppShell";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

type PreviewTab =
  | "overview"
  | "observations"
  | "gallery"
  | "analysis"
  | "metrics"
  | "reports";

const PREVIEW_NAV: {
  id: PreviewTab;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "overview", label: "Patient Overview", icon: LayoutDashboard },
  { id: "observations", label: "Observation Records", icon: Camera },
  { id: "gallery", label: "Image Gallery", icon: Images },
  { id: "analysis", label: "Analysis Info", icon: CheckSquare },
  { id: "metrics", label: "Research Metrics", icon: Activity },
  { id: "reports", label: "Reports", icon: FileText },
];

const SAMPLE_RECORDS = [
  {
    id: "demo-obs-003",
    date: "29 Sep 2026",
    site: "Right distal lower limb (Sample)",
    dims: "1200 × 900 px",
    calibration: "Uncalibrated (px² only)",
    model: "Unavailable (no weights)",
    review: "Pending",
  },
  {
    id: "demo-obs-002",
    date: "22 Sep 2026",
    site: "Right distal lower limb (Sample)",
    dims: "1200 × 900 px",
    calibration: "Uncalibrated (px² only)",
    model: "Unavailable (no weights)",
    review: "Reviewed",
  },
  {
    id: "demo-obs-001",
    date: "01 Sep 2026",
    site: "Right distal lower limb (Sample)",
    dims: "1200 × 900 px",
    calibration: "Uncalibrated (px² only)",
    model: "Unavailable (no weights)",
    review: "Reviewed",
  },
];

export function ProductPreviewSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("overview");
  const [roleView, setRoleView] = useState<"reviewer" | "patient">("reviewer");

  return (
    <section
      id="product-preview"
      aria-labelledby="preview-heading"
      className="border-b border-[#E9E5DF] bg-[#F8F7F4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
                Interactive Application Preview
              </p>
              <h2
                id="preview-heading"
                className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl"
              >
                Inside the WoundTrack Edge workspace
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#707070] sm:text-base">
                Explore the actual dashboard layout, sample observation records,
                verified image gallery, research metrics, and report views
                before launching the live platform.
              </p>
            </div>

            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#350D18] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#4A1423]"
            >
              <span>Launch Platform</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Browser-Framed Application Preview */}
          <div className="mt-10 overflow-hidden rounded-[14px] border border-[#E9E5DF] bg-[#FFFFFF] shadow-[0_12px_32px_rgba(36,36,36,0.07)]">
            {/* Browser Top Chrome + Clear Sample Data Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E5DF] bg-[#F8F7F4] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D3CA]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D3CA]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D3CA]" />
                <span className="ml-2 rounded-[6px] border border-[#E9E5DF] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#707070]">
                  localhost:3000/dashboard
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#E6C7BE] bg-[#F6EAE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#8F3F2D]">
                  SAMPLE PREVIEW DATA — NOT REAL PATIENT INFORMATION
                </span>
                <div
                  role="group"
                  aria-label="Preview workspace role"
                  className="inline-flex rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] p-0.5"
                >
                  {(["reviewer", "patient"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRoleView(r)}
                      aria-pressed={roleView === r}
                      className={`rounded-[6px] px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                        roleView === r
                          ? "bg-[#350D18] text-[#FFFFFF]"
                          : "text-[#707070] hover:text-[#242424]"
                      }`}
                    >
                      {r} view
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Application Shell Body */}
            <div className="grid min-h-[500px] lg:grid-cols-12">
              {/* Sidebar Navigation */}
              <aside
                aria-label="Preview sidebar navigation"
                className="border-b border-[#E9E5DF] bg-[#F8F7F4] p-4 lg:col-span-3 lg:border-b-0 lg:border-r"
              >
                <div className="flex items-center gap-2.5 border-b border-[#E9E5DF] pb-3.5">
                  <BandageMark size={24} />
                  <div>
                    <p className="text-xs font-semibold text-[#242424]">
                      WoundTrack Edge
                    </p>
                    <p className="text-[10px] text-[#707070]">
                      {roleView === "reviewer"
                        ? "Reviewer Workspace"
                        : "Patient Journal"}
                    </p>
                  </div>
                </div>

                <nav className="mt-3 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
                  {PREVIEW_NAV.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-left text-xs font-medium transition-colors ${
                          active
                            ? "bg-[#FFFFFF] font-semibold text-[#350D18] shadow-xs ring-1 ring-[#E9E5DF]"
                            : "text-[#707070] hover:bg-[#EFECE6] hover:text-[#242424]"
                        }`}
                      >
                        <Icon
                          size={14}
                          className={active ? "text-[#B85E46]" : "text-[#707070]"}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-5 hidden rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] p-3 text-[11px] text-[#707070] lg:block">
                  <div className="flex items-center gap-1.5 font-semibold text-[#242424]">
                    <Settings size={13} className="text-[#78836B]" aria-hidden="true" />
                    <span>Live Routes</span>
                  </div>
                  <p className="mt-1">
                    Launch the workspace to test authenticated API endpoints or
                    explicit Demo Mode.
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <Link
                      href="/patients"
                      className="inline-flex items-center gap-1 rounded border border-[#E9E5DF] px-2 py-0.5 text-[10px] font-medium text-[#242424] hover:border-[#B85E46]"
                    >
                      <Users size={11} /> Patients
                    </Link>
                    <Link
                      href="/follow-up"
                      className="inline-flex items-center gap-1 rounded border border-[#E9E5DF] px-2 py-0.5 text-[10px] font-medium text-[#242424] hover:border-[#B85E46]"
                    >
                      <GitCompare size={11} /> Follow-up
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Main Preview Content Area */}
              <div className="p-5 sm:p-6 lg:col-span-9">
                {activeTab === "overview" && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3.5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B85E46]">
                          {roleView === "reviewer"
                            ? "Reviewer Overview · Sample Cohort"
                            : "Patient Journal · DEMO-SUBJ-0104"}
                        </p>
                        <h3 className="text-lg font-semibold text-[#242424]">
                          {roleView === "reviewer"
                            ? "Subject & Wound Monitoring Queue"
                            : "My Active Wound Observations"}
                        </h3>
                      </div>
                      <span className="rounded-[6px] border border-[#E9E5DF] bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-medium text-[#707070]">
                        Sample Fixture · Demo Mode
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          label:
                            roleView === "reviewer"
                              ? "Sample Subjects"
                              : "Active Wounds",
                          value: roleView === "reviewer" ? "1" : "2",
                          sub: "DEMO-SUBJ-0104",
                        },
                        {
                          label: "Observation Records",
                          value: "3",
                          sub: "Linked by wound_id",
                        },
                        {
                          label: "Pending Review",
                          value: "1",
                          sub: "demo-obs-003",
                        },
                        {
                          label: "Next Due Slot",
                          value: "02 Oct",
                          sub: "Every 3 days schedule",
                        },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-3.5"
                        >
                          <p className="text-[11px] font-medium text-[#707070]">
                            {stat.label}
                          </p>
                          <p className="mt-1 text-xl font-semibold text-[#242424] tabular-nums">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-[11px] text-[#707070]">
                            {stat.sub}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="grid gap-4 lg:grid-cols-12">
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#FFFFFF] p-4 lg:col-span-7">
                        <p className="text-xs font-semibold text-[#242424]">
                          Active Wound Sites (Sample Subject 0104)
                        </p>
                        <div className="mt-3 space-y-2.5">
                          {[
                            {
                              id: "demo-wd-03",
                              label: "Right distal lower limb (Demo)",
                              obs: "3 observations · Last: 29 Sep 2026",
                              status: "Pending review",
                            },
                            {
                              id: "demo-wd-04",
                              label: "Left lateral malleolus (Demo)",
                              obs: "1 observation · Last: 15 Sep 2026",
                              status: "Active",
                            },
                          ].map((w) => (
                            <div
                              key={w.id}
                              className="flex items-center justify-between gap-3 rounded-[8px] border border-[#E9E5DF] bg-[#F8F7F4] p-3 text-xs"
                            >
                              <div>
                                <p className="font-semibold text-[#242424]">
                                  {w.label}
                                </p>
                                <p className="text-[11px] text-[#707070]">
                                  {w.obs}
                                </p>
                              </div>
                              <span className="rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#350D18]">
                                {w.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4 lg:col-span-5">
                        <p className="text-xs font-semibold text-[#242424]">
                          Demo Schedule Slots
                        </p>
                        <ul className="mt-3 space-y-2 text-xs">
                          {[
                            { date: "01 Sep 2026", state: "Completed (demo-obs-001)" },
                            { date: "22 Sep 2026", state: "Completed (demo-obs-002)" },
                            { date: "29 Sep 2026", state: "Pending (demo-obs-003)" },
                            { date: "02 Oct 2026", state: "Upcoming slot" },
                          ].map((slot) => (
                            <li
                              key={slot.date}
                              className="flex items-center justify-between rounded-[6px] border border-[#E9E5DF] bg-[#FFFFFF] px-3 py-1.5"
                            >
                              <span className="font-medium text-[#242424] tabular-nums">
                                {slot.date}
                              </span>
                              <span className="text-[11px] text-[#707070]">
                                {slot.state}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "observations" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                      <h3 className="text-base font-semibold text-[#242424]">
                        Observation Records (Sample Fixtures)
                      </h3>
                      <span className="text-xs text-[#707070]">
                        Timezone: Asia/Kolkata
                      </span>
                    </div>
                    <div className="overflow-x-auto rounded-[10px] border border-[#E9E5DF]">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#E9E5DF] bg-[#F8F7F4] text-[#707070]">
                            <th className="px-3.5 py-2.5 font-semibold">ID</th>
                            <th className="px-3.5 py-2.5 font-semibold">Captured</th>
                            <th className="px-3.5 py-2.5 font-semibold">Calibration</th>
                            <th className="px-3.5 py-2.5 font-semibold">Model Run</th>
                            <th className="px-3.5 py-2.5 font-semibold">Review</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E9E5DF]">
                          {SAMPLE_RECORDS.map((row) => (
                            <tr key={row.id} className="hover:bg-[#F8F7F4]">
                              <td className="px-3.5 py-3 font-mono text-[11px] font-semibold text-[#242424]">
                                {row.id}
                              </td>
                              <td className="px-3.5 py-3 tabular-nums text-[#242424]">
                                {row.date}
                              </td>
                              <td className="px-3.5 py-3 text-[#707070]">
                                {row.calibration}
                              </td>
                              <td className="px-3.5 py-3 text-[#707070]">
                                {row.model}
                              </td>
                              <td className="px-3.5 py-3 font-medium text-[#350D18]">
                                {row.review}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === "gallery" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                      <h3 className="text-base font-semibold text-[#242424]">
                        Authenticated Open-License Image Gallery
                      </h3>
                      <span className="text-xs text-[#707070]">
                        Wikimedia Commons Demonstration Assets
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {[
                        {
                          src: "/assets/clinical/wound-photography/arm-abrasion-day0.jpg",
                          title: "Arm Abrasion · Day 0",
                          meta: "CC BY-SA 3.0 · Baseline Demo",
                        },
                        {
                          src: "/assets/clinical/wound-photography/arm-abrasion-day2.jpg",
                          title: "Arm Abrasion · Day 2",
                          meta: "CC BY-SA 3.0 · Follow-up Demo",
                        },
                        {
                          src: "/assets/clinical/wound-photography/finger-abrasion.jpg",
                          title: "Finger Abrasion · Sample",
                          meta: "Attribution · 1200 × 900 px",
                        },
                      ].map((img) => (
                        <figure
                          key={img.src}
                          className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4]"
                        >
                          <div className="aspect-[4/3] overflow-hidden border-b border-[#E9E5DF]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img.src}
                              alt={img.title}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <figcaption className="p-3">
                            <p className="text-xs font-semibold text-[#242424]">
                              {img.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#707070]">
                              {img.meta}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "analysis" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                      <h3 className="text-base font-semibold text-[#242424]">
                        Analysis Provenance &amp; Honest Model Status
                      </h3>
                      <span className="rounded-full border border-[#F0D5AF] bg-[#FDF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#A66B16]">
                        Model Checkpoint Unloaded
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4 text-xs">
                        <p className="font-semibold text-[#242424]">
                          ImageAsset Metadata
                        </p>
                        <dl className="mt-3 space-y-2">
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Asset ID</dt>
                            <dd className="font-mono text-[#242424]">demo-img-003</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Dimensions</dt>
                            <dd className="tabular-nums text-[#242424]">1200 × 900 px</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Calibration</dt>
                            <dd className="text-[#242424]">uncalibrated (none)</dd>
                          </div>
                        </dl>
                      </div>
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4 text-xs">
                        <p className="font-semibold text-[#242424]">
                          ModelRun Record
                        </p>
                        <dl className="mt-3 space-y-2">
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Execution Status</dt>
                            <dd className="font-semibold text-[#A66B16]">unavailable</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Pixel / Physical Area</dt>
                            <dd className="text-[#242424]">null (no checkpoint)</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#707070]">Policy</dt>
                            <dd className="text-[#242424]">Never fabricate masks</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "metrics" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                      <h3 className="text-base font-semibold text-[#242424]">
                        Scoped Research Evaluation Summary
                      </h3>
                      <Link
                        href="/analytics"
                        className="text-xs font-semibold text-[#350D18] underline-offset-4 hover:underline"
                      >
                        Open /analytics
                      </Link>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4">
                        <p className="text-[11px] text-[#707070]">Lower Limb V3</p>
                        <p className="mt-1 text-xl font-semibold text-[#242424] tabular-nums">
                          0.490 Dice
                        </p>
                        <p className="mt-1 text-[11px] text-[#707070]">
                          n = 363 · 0.38 s latency
                        </p>
                      </div>
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4">
                        <p className="text-[11px] text-[#707070]">CO2Wounds Subset</p>
                        <p className="mt-1 text-xl font-semibold text-[#242424] tabular-nums">
                          0.426 Dice
                        </p>
                        <p className="mt-1 text-[11px] text-[#707070]">
                          n = 3 · unstable small sample
                        </p>
                      </div>
                      <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-4">
                        <p className="text-[11px] text-[#707070]">SurgWound-Bench</p>
                        <p className="mt-1 text-xl font-semibold text-[#242424] tabular-nums">
                          n = 103
                        </p>
                        <p className="mt-1 text-[11px] text-[#707070]">
                          Healing attribute only
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "reports" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                      <h3 className="text-base font-semibold text-[#242424]">
                        Print &amp; PDF Observation Report Preview
                      </h3>
                      <Link
                        href="/reports"
                        className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#E9E5DF] bg-[#F8F7F4] px-3 py-1.5 text-xs font-semibold text-[#242424] hover:border-[#B85E46]"
                      >
                        <Printer size={13} aria-hidden="true" />
                        <span>Open /reports</span>
                      </Link>
                    </div>
                    <div className="rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4] p-5 text-xs">
                      <div className="flex items-start justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                        <div>
                          <p className="font-semibold uppercase tracking-wider text-[#707070]">
                            WoundTrack Edge · Research Summary
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#242424]">
                            Sample Subject 0104 (DEMO-SUBJ-0104)
                          </p>
                        </div>
                        <span className="rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#350D18]">
                          Template Preview
                        </span>
                      </div>
                      <p className="mt-3 text-[#707070]">
                        Includes observation capture dates, calibration
                        provenance, model execution status, reviewer decisions,
                        and mandatory non-clinical research disclaimer.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

