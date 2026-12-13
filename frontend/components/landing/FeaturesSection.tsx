import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Camera,
  CheckSquare,
  Cpu,
  FileText,
  GitCompare,
  Layers,
  UploadCloud,
  Users,
} from "lucide-react";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

interface FeatureItem {
  title: string;
  description: string;
  route: string;
  tag: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Patient Management",
    description:
      "Enroll subjects with backend-generated UUIDs, pseudonymous research IDs (SUBJ-XXXXXXXX), consent records, and invitation links.",
    route: "/patients",
    tag: "RBAC · Reviewer",
    icon: Users,
  },
  {
    title: "Wound Observation",
    description:
      "Track multiple anatomical wound sites per subject with onset provenance, timezone-aware capture timestamps, and follow-up schedules.",
    route: "/dashboard",
    tag: "Longitudinal",
    icon: Camera,
  },
  {
    title: "Image Upload",
    description:
      "Submit standard RGB photos (JPEG, PNG, WebP up to 10 MB) via file upload or live browser webcam with 10 mm marker verification.",
    route: "/assessment",
    tag: "Capture",
    icon: UploadCloud,
  },
  {
    title: "AI Segmentation",
    description:
      "WoundUNet boundary prediction with binary mask, contour points, pixel area (px²), bounding box, and live SSE stage progress.",
    route: "/analysis/demo-obs-001",
    tag: "WoundUNet",
    icon: Layers,
  },
  {
    title: "Classification",
    description:
      "ResNet-18 binary wound-vs-healthy screening (Lower Limb V3) combined with SurgWound healing-status attribute tracking.",
    route: "/analytics",
    tag: "SurgWound",
    icon: Cpu,
  },
  {
    title: "Image Comparison",
    description:
      "Lockable side-by-side visit comparison with synced overlay opacity, calibration status parity, and longitudinal area delta.",
    route: "/follow-up",
    tag: "Follow-up",
    icon: GitCompare,
  },
  {
    title: "Reviewer Workflow",
    description:
      "Dedicated triage queue with Original, Outline, Overlay, and Mask inspection, zoom/pan controls, and versioned review sign-off.",
    route: "/review",
    tag: "Human-in-Loop",
    icon: CheckSquare,
  },
  {
    title: "Analytics",
    description:
      "Dataset-scoped evaluation views (Lower Limb V3, CO2Wounds subset, SurgWound) with confidence distributions and JSON export.",
    route: "/analytics",
    tag: "Benchmarks",
    icon: Activity,
  },
  {
    title: "PDF Report Generation",
    description:
      "Structured, print-ready and PDF observation summaries embedding model versions, calibration caveats, and prototype disclaimers.",
    route: "/reports",
    tag: "Audit Trail",
    icon: FileText,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-[#E9E5DF] bg-[#FFFFFF] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
              Platform Capabilities
            </p>
            <h2
              id="features-heading"
              className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl"
            >
              Nine integrated clinical research modules
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#707070] sm:text-base">
              Every module maps directly to an implemented workspace route with
              role-scoped access control and transparent calibration checks.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.route}
                  className="group flex flex-col justify-between rounded-[12px] border border-[#E9E5DF] bg-[#F8F7F4] p-5 transition-all duration-150 hover:border-[#B85E46] hover:bg-[#FFFFFF] hover:shadow-[0_6px_20px_rgba(36,36,36,0.05)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] text-[#350D18] transition-colors group-hover:border-[#B85E46] group-hover:text-[#B85E46]">
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-[#E9E5DF] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#707070]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-[#242424]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#707070]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E9E5DF] pt-3 text-xs font-semibold text-[#350D18]">
                    <span className="font-mono text-[11px] font-normal text-[#707070]">
                      {item.route}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:text-[#B85E46]">
                      <span>Open module</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

