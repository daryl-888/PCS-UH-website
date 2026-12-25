"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessagesSquare, Mail } from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";
import ButtonLink from "@/components/ButtonLink";
import CodeTickerVertical from "@/components/CodeTickerVertical";
import DecodeText from "@/components/DecodeText";
import TerminalCard from "@/components/TerminalCard";
import Reveal from "@/components/Reveal";
import { DISCORD_URL, MEMBERSHIP_FORM_URL } from "@/data/nav";

const buttonPop = {
  hidden: { opacity: 0, y: 24, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 260, damping: 18, delay: 0.3 + i * 0.09 },
  }),
};

function Pop({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={buttonPop}
    >
      {children}
    </motion.div>
  );
}

export default function FinalCTA() {
  return (
    <section
      id="join"
      className="relative flex min-h-screen min-h-dvh flex-col justify-center border-t border-line py-20"
      aria-label="Join UH PCS"
    >
      <AnimatedGrid depthShift />
      <CodeTickerVertical className="left-0" reverse />
      <CodeTickerVertical className="right-[6%]" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <TerminalCard
            label="pcs://join/access_control"
            contentClassName="p-8 text-center sm:p-12 md:p-16"
            corners
            beam
          >
            <p className="mb-6 font-mono text-[11px] tracking-[0.3em] text-gpu">
              {"SEC.04 // ACCESS_CONTROL"}
            </p>
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold uppercase leading-tight tracking-tight text-textPrimary sm:text-5xl md:text-6xl">
              <DecodeText text="Start before" /> <span className="text-gpu"><DecodeText text="you feel ready." delay={0.3} /></span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-textSecondary">
              You do not need CUDA experience to join. PCS is built for
              students who are curious, ambitious, and ready to learn by
              building.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Pop index={0}>
                <ButtonLink href={MEMBERSHIP_FORM_URL} size="lg">
                  Become a Member
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/button:translate-x-0.5"
                    aria-hidden
                  />
                </ButtonLink>
              </Pop>
              {DISCORD_URL ? (
                <Pop index={1}>
                  <ButtonLink href={DISCORD_URL} variant="secondary" size="lg">
                    <MessagesSquare className="h-4 w-4" aria-hidden />
                    Join Discord
                  </ButtonLink>
                </Pop>
              ) : null}
              <Pop index={2}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-textSecondary transition-colors hover:text-holo"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Contact Officers
                </Link>
              </Pop>
            </div>
          </TerminalCard>
        </Reveal>
      </div>
    </section>
  );
}
