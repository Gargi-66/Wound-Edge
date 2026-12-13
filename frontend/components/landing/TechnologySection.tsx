"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Server,
  Shield,
} from "lucide-react";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

interface ArchitectureNode {
  id: string;
  label: string;
  stack: string;
  status: string;
  summary: string;
  details: string[];
}

const ARCH_NODES: ArchitectureNode[] = [
  {
    id: "frontend",
    label: "Frontend Application",
    stack: "Next.js 16 · React 19 · TypeScript · Tailwind CSS",
    status: "Implemented (:3000)",
    summary:
      "Role-adaptive App Router interface separating Patient Wound Journal and Reviewer Inspection workspaces with live SSE analysis streaming and explicit Demo Mode fallback.",
    details: [
      "13 routes covering auth, capture, review, follow-up, analytics, and reports",
      "Honest ImageCanvas: never fabricates live masks when checkpoints are absent",
      "Strict calibration status checks (px² default vs verified 10 mm marker cm²)",
    ],
  },
  {
    id: "backend",
    label: "Backend API Service",
    stack: "FastAPI · Python · Pydantic · SQLAlchemy (Target)",
    status: "Prototype API (:8000)",
    summary:
      "FastAPI backend exposing /api/health, /api/observations, and /api/analyze, paired with a documented SQLAlchemy 2.x + SQLite/Alembic relational persistence blueprint.",
    details: [
      "Live prototype endpoints in backend/main.py with CORS and Pydantic validation",
      "Documented 15-table relational ERD with UUIDv4 keys and composite foreign keys",
      "Argon2id + JWT/session RBAC and immutable storage/raw/ asset pipeline spec",
    ],
  },
  {
    id: "woundunet",
    label: "WoundUNet",
    stack: "U-Net Segmentation (U-Net-Binary v0.9-proto · Stage 9)",
    status: "Evaluation Baseline",
    summary:
      "U-Net-based semantic segmentation module designed to predict binary wound masks, contour points, bounding boxes, and pixel areas from standard RGB captures.",
    details: [
      "Evaluated on Lower Limb V3 (n = 363) and CO2Wounds local subset (n = 3)",
      "0.38 s mean single-frame CPU/Edge latency reported in repository analytics",
      "Reports execution_status='unavailable' cleanly if model weights are not mounted",
    ],
  },
  {
    id: "surgwound",
    label: "SurgWound & ResNet-18",
    stack: "ResNet-18 Classifier · SurgWound-Bench Attribute Baseline",
    status: "Evaluation Baseline",
    summary:
      "ResNet-18 binary wound-versus-healthy screening combined with SurgWound healing-status attribute tracking to organize longitudinal review queues.",
    details: [
      "ResNet-18 trained on Lower Limb V3 for wound vs. healthy classification",
      "SurgWound-Bench (n = 103) provides healing-status attribute evaluation scope",
      "Outputs feed reviewer triage queues rather than autonomous clinical decisions",
    ],
  },
];

export function TechnologySection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("woundunet");
  const selectedNode =
    ARCH_NODES.find((n) => n.id === selectedNodeId) ?? ARCH_NODES[0];

  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="border-b border-[#E9E5DF] bg-[#FFFFFF] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
              System Architecture
            </p>
            <h2
              id="technology-heading"
              className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl"
            >
              Modular medical imaging stack with transparent boundaries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#707070] sm:text-base">
              Built around decoupled segmentation, classification, FastAPI API
              services, and an inspectable Next.js workspace. Select any
              component in the diagram to inspect its role and repository
              status.
            </p>
          </div>

          {/* 4-Card Core Technology Summary */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: "woundunet",
                icon: Layers,
                title: "WoundUNet",
                subtitle: "U-Net Segmentation",
                body: "Binary wound mask prediction, contour extraction, bounding box coordinates, and pixel-area estimation.",
              },
              {
                id: "surgwound",
                icon: Cpu,
                title: "SurgWound",
                subtitle: "ResNet-18 Classification",
                body: "ResNet-18 wound-vs-healthy screening paired with SurgWound healing-status attribute evaluation.",
              },
              {
                id: "backend",
                icon: Server,
                title: "Backend",
                subtitle: "FastAPI · Python · SQLAlchemy",
                body: "FastAPI REST & SSE endpoints backed by a relational SQLAlchemy + SQLite/Alembic persistence architecture.",
              },
              {
                id: "frontend",
                icon: Database,
                title: "Frontend",
                subtitle: "Next.js · React · TypeScript",
                body: "App Router workspace with role-scoped portals, synchronized ImageCanvas, and print-ready reporting.",
              },
            ].map((card) => {
              const Icon = card.icon;
              const active = selectedNodeId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedNodeId(card.id)}
                  aria-pressed={active}
                  className={`flex flex-col rounded-[12px] border p-5 text-left transition-all duration-150 ${
                    active
                      ? "border-[#350D18] bg-[#F8F7F4] ring-1 ring-[#350D18]"
                      : "border-[#E9E5DF] bg-[#FFFFFF] hover:border-[#B85E46]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] text-[#350D18]">
                      <Icon size={17} aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#B85E46]">
                      {active ? "Selected" : "Inspect"}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#242424]">
                    {card.title}
                  </h3>
                  <p className="text-xs font-medium text-[#78836B]">
                    {card.subtitle}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#707070]">
                    {card.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Architecture Diagram + Detail Inspector */}
          <div className="mt-8 grid gap-6 rounded-[14px] border border-[#E9E5DF] bg-[#F8F7F4] p-5 lg:grid-cols-12 lg:p-6">
            {/* Diagram Canvas */}
            <div className="lg:col-span-7">
              <div className="rounded-[10px] border border-[#E9E5DF] bg-[#FFFFFF] p-5">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#E9E5DF] pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                    System Architecture Topology
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#707070]">
                    <Shield size={13} className="text-[#78836B]" aria-hidden="true" />
                    Click nodes to inspect
                  </span>
                </div>

                {/* Layered Flow Diagram */}
                <div className="space-y-4">
                  {/* Row 1: Client -> API */}
                  <div className="grid items-center gap-3 md:grid-cols-11">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId("frontend")}
                      className={`rounded-[10px] border p-3.5 text-left transition-colors md:col-span-5 ${
                        selectedNodeId === "frontend"
                          ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF]"
                          : "border-[#E9E5DF] bg-[#F8F7F4] text-[#242424] hover:border-[#B85E46]"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                        Client Workspace (:3000)
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        Next.js 16 + TypeScript
                      </p>
                      <p className="mt-1 text-[11px] opacity-80">
                        Patient &amp; Reviewer Portals
                      </p>
                    </button>

                    <div className="flex flex-col items-center justify-center text-center md:col-span-1">
                      <ArrowRight
                        size={16}
                        className="rotate-90 text-[#B85E46] md:rotate-0"
                        aria-hidden="true"
                      />
                      <span className="mt-0.5 text-[10px] font-medium text-[#707070]">
                        REST/SSE
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedNodeId("backend")}
                      className={`rounded-[10px] border p-3.5 text-left transition-colors md:col-span-5 ${
                        selectedNodeId === "backend"
                          ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF]"
                          : "border-[#E9E5DF] bg-[#F8F7F4] text-[#242424] hover:border-[#B85E46]"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                        API Service (:8000)
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        FastAPI + Python
                      </p>
                      <p className="mt-1 text-[11px] opacity-80">
                        /health · /observations · /analyze
                      </p>
                    </button>
                  </div>

                  {/* Connector Bar */}
                  <div className="flex items-center justify-center gap-3 py-1 text-[11px] text-[#707070]">
                    <span className="h-px flex-1 bg-[#E9E5DF]" />
                    <span>Dispatches validation, persistence &amp; inference</span>
                    <span className="h-px flex-1 bg-[#E9E5DF]" />
                  </div>

                  {/* Row 2: ML Pipelines + Persistence */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId("woundunet")}
                      className={`rounded-[10px] border p-3.5 text-left transition-colors ${
                        selectedNodeId === "woundunet"
                          ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF]"
                          : "border-[#E9E5DF] bg-[#F8F7F4] text-[#242424] hover:border-[#B85E46]"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                        Segmentation
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        WoundUNet (U-Net)
                      </p>
                      <p className="mt-1 text-[11px] opacity-80">
                        Mask, bbox, px² area
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedNodeId("surgwound")}
                      className={`rounded-[10px] border p-3.5 text-left transition-colors ${
                        selectedNodeId === "surgwound"
                          ? "border-[#350D18] bg-[#350D18] text-[#FFFFFF]"
                          : "border-[#E9E5DF] bg-[#F8F7F4] text-[#242424] hover:border-[#B85E46]"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                        Classification
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        SurgWound / ResNet-18
                      </p>
                      <p className="mt-1 text-[11px] opacity-80">
                        Screening &amp; status label
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedNodeId("backend")}
                      className="rounded-[10px] border border-dashed border-[#D6CFC5] bg-[#F8F7F4] p-3.5 text-left text-[#242424] transition-colors hover:border-[#B85E46]"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#78836B]">
                        Persistence Spec
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        SQLAlchemy + storage/raw
                      </p>
                      <p className="mt-1 text-[11px] text-[#707070]">
                        15-table target schema
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Component Inspector */}
            <div className="flex flex-col justify-between rounded-[10px] border border-[#E9E5DF] bg-[#FFFFFF] p-5 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B85E46]">
                    Component Specification
                  </span>
                  <span className="rounded-full border border-[#E9E5DF] bg-[#F8F7F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#350D18]">
                    {selectedNode.status}
                  </span>
                </div>

                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#242424]">
                  {selectedNode.label}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#78836B]">
                  {selectedNode.stack}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#707070]">
                  {selectedNode.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#E9E5DF] pt-4 text-xs text-[#242424]">
                  {selectedNode.details.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B85E46]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed text-[#707070]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

