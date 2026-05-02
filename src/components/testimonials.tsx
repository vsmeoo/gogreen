"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Star } from "@/components/icons";

const items = [
  {
    quote:
      "Their team handled engineering, permits and field execution as one. We never lost a week to coordination — that's rare in commercial solar.",
    author: "Project Director",
    org: "Mid-Atlantic developer",
    project: "1.2 MW DG · MD",
  },
  {
    quote:
      "The R&R was completed on schedule with zero damage to the new roof. Documentation, labeling and re-commissioning were exceptional.",
    author: "Asset Manager",
    org: "Commercial portfolio",
    project: "320 kW R&R · PA",
  },
  {
    quote:
      "When an inverter went down, GoGreen had eyes on the system within hours. The 48-hr SLA isn't a marketing line — it's how they actually operate.",
    author: "Facilities Lead",
    org: "Distribution facility",
    project: "880 kW O&M · VA",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Trusted by"
              title={
                <>
                  What clients <span className="italic text-accent">consistently</span> tell us.
                </>
              }
            />
          </div>
          <div className="lg:col-span-5 lg:pt-6 flex flex-col gap-2 text-[14px] text-muted">
            <div className="flex items-center gap-2">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 text-accent" />
                ))}
              </span>
              <span className="text-ink font-medium">5.0</span>
              <span>· Google Reviews</span>
            </div>
            <p>Reliability, technical depth, and the ability to solve in real-time.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-2xl border border-line bg-white p-7 lg:p-8 flex flex-col"
            >
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="size-3.5" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-[20px] sm:text-[22px] leading-[1.25] tracking-tight text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto pt-8 flex items-center justify-between text-[12.5px]">
                <div>
                  <div className="font-medium text-ink">{t.author}</div>
                  <div className="text-muted">{t.org}</div>
                </div>
                <div className="text-muted-2 font-mono uppercase tracking-[0.14em]">
                  {t.project}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
