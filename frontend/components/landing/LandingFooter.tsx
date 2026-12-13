import React from "react";
import Link from "next/link";
import { BandageMark } from "@/components/layout/AppShell";

export function LandingFooter() {
  return (
    <footer className="bg-[#350D18] text-[#F8F7F4]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 md:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BandageMark size={28} />
              <span className="text-base font-semibold tracking-tight text-[#FFFFFF]">
                WoundTrack Edge
              </span>
            </Link>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-[#E9E5DF]/80">
              Observe. Analyse. Monitor.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#E9E5DF]/80">
              An AI-assisted research platform for standardized RGB wound-image
              observation, U-Net segmentation review, and longitudinal
              healing-status tracking.
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#E9E5DF]/80">
                <li>
                  <Link href="/dashboard" className="hover:text-[#FFFFFF]">
                    Launch Workspace
                  </Link>
                </li>
                <li>
                  <Link href="/patients" className="hover:text-[#FFFFFF]">
                    Patient Management
                  </Link>
                </li>
                <li>
                  <Link href="/assessment" className="hover:text-[#FFFFFF]">
                    Observation Upload
                  </Link>
                </li>
                <li>
                  <Link href="/review" className="hover:text-[#FFFFFF]">
                    Reviewer Queue
                  </Link>
                </li>
                <li>
                  <Link href="/follow-up" className="hover:text-[#FFFFFF]">
                    Follow-up Compare
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Technology
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#E9E5DF]/80">
                <li>
                  <a href="#technology" className="hover:text-[#FFFFFF]">
                    System Architecture
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-[#FFFFFF]">
                    6-Stage Workflow
                  </a>
                </li>
                <li>
                  <Link href="/settings" className="hover:text-[#FFFFFF]">
                    API Health &amp; Models
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Research
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#E9E5DF]/80">
                <li>
                  <a href="#research" className="hover:text-[#FFFFFF]">
                    Dataset Benchmarks
                  </a>
                </li>
                <li>
                  <Link href="/analytics" className="hover:text-[#FFFFFF]">
                    Model Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/reports" className="hover:text-[#FFFFFF]">
                    Observation Reports
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Project
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#E9E5DF]/80">
                <li>
                  <a href="#about" className="hover:text-[#FFFFFF]">
                    About Platform
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#FFFFFF]">
                    Features
                  </a>
                </li>
                <li>
                  <Link href="/login" className="hover:text-[#FFFFFF]">
                    Sign In
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/Gargi-66/Wound-Edge"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FFFFFF]"
                  >
                    GitHub Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Research Prototype Disclaimer */}
        <div className="mt-10 rounded-[10px] border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 p-4 text-xs leading-relaxed text-[#E9E5DF]/85">
          <strong className="font-semibold text-[#FFFFFF]">
            Research Prototype Disclaimer:
          </strong>{" "}
          WoundTrack Edge is an academic and engineering research prototype—not a
          clinically validated or cleared medical device. It must not be used for
          autonomous diagnosis, clinical triage, or treatment decisions.
          Physical <code className="text-[#FFFFFF]">cm²</code> area values
          require verified reference-marker calibration; uncalibrated imagery
          remains in pixels (<code className="text-[#FFFFFF]">px²</code>).
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/15 pt-6 text-[11px] text-[#E9E5DF]/70">
          <span>WoundTrack Edge · Research &amp; Engineering Prototype</span>
          <span>Next.js · FastAPI · WoundUNet · SurgWound</span>
        </div>
      </div>
    </footer>
  );
}

