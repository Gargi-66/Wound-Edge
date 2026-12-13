import React from "react";
import {
  Camera,
  CheckSquare,
  Clock,
  ScanLine,
} from "lucide-react";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

const PILLARS = [
  {
    icon: Camera,
    title: "The problem of inconsistent wound-image monitoring",
    description:
      "Standard photographs taken across clinic visits or home check-ins vary widely in camera distance, angle, and ambient lighting—making visual comparison unreliable without structured provenance.",
  },
  {
    icon: Clock,
    title: "The importance of longitudinal observation",
    description:
      "Single snapshots rarely capture healing trajectories. Linking repeat observations to a specific patient and wound ID with timezone-aware timestamps enables systematic change tracking.",
  },
  {
    icon: ScanLine,
    title: "The role of AI-assisted image analysis",
    description:
      "U-Net segmentation (WoundUNet) and ResNet-18 / SurgWound classification structure raw RGB photographs into inspectable boundary masks, pixel areas, and healing-status attributes.",
  },
  {
    icon: CheckSquare,
    title: "The need for human reviewer inspection",
    description:
      "Automated outputs serve strictly as research decision support. Every segmentation mask, calibration marker check, and longitudinal delta requires human reviewer verification and sign-off.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E9E5DF] bg-[#FFFFFF] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <RevealOnScroll>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Narrative & Structured Imagery */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85E46]">
                About the Platform
              </p>
              <h2
                id="about-heading"
                className="font-editorial mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#242424] sm:text-4xl"
              >
                Built for reproducible, human-supervised wound observation.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#707070] sm:text-base">
                WoundTrack Edge pairs accessible RGB photography with structured
                data provenance so researchers and clinical reviewers can
                evaluate wound boundaries consistently across time without
                proprietary camera hardware.
              </p>

              {/* Authentic Medical Research Imagery Pair */}
              <div className="mt-7 grid grid-cols-2 gap-3.5">
                <figure className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4]">
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E9E5DF]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/clinical/dressings/medical-gauze.jpg"
                      alt="Medical gauze dressings used in standardized wound care documentation"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2 text-[11px] text-[#707070]">
                    Standardized dressing reference (CC BY-SA 4.0)
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-[10px] border border-[#E9E5DF] bg-[#F8F7F4]">
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E9E5DF]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/clinical/dressings/surgical-paper-tape.jpg"
                      alt="Surgical paper tape reference used in clinical wound care"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2 text-[11px] text-[#707070]">
                    Clinical care documentation (CC BY-SA 4.0)
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right 2x2 Pillar Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="rounded-[12px] border border-[#E9E5DF] bg-[#F8F7F4] p-5 transition-colors duration-150 hover:border-[#D3CCC2]"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E9E5DF] bg-[#FFFFFF] text-[#350D18]">
                      <Icon size={17} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold leading-snug text-[#242424]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#707070]">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

