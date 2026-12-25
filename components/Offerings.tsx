"use client";

import {
  Cpu,
  CircuitBoard,
  Boxes,
  Network,
  type LucideIcon,
} from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";
import CodeTickerVertical from "@/components/CodeTickerVertical";
import DecodeText from "@/components/DecodeText";
import OfferNode from "@/components/OfferNode";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { offerings } from "@/data/offerings";

const icons: Record<string, LucideIcon> = {
  cpu: Cpu,
  circuit: CircuitBoard,
  boxes: Boxes,
  network: Network,
};

export default function Offerings() {
  return (
    <section
      id="offer"
      className="relative flex min-h-screen min-h-dvh flex-col justify-center border-t border-line py-24"
      aria-label="What we offer"
    >
      <AnimatedGrid depthShift />
      <CodeTickerVertical className="left-0" reverse />
      <CodeTickerVertical className="right-[3%]" />
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
        {/* left column this time — alternates with Mission's right column so
            the GPU's open side changes with it as you scroll */}
        <div className="lg:grid lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel
                code="SEC.02 // ACTIVE_PROTOCOLS"
                title={<DecodeText text="What We Offer" />}
                subtitle="From first CUDA kernel to portfolio-ready systems."
                className="mb-0 md:mb-0"
              />
            </Reveal>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {offerings.map((offering, i) => (
                <OfferNode
                  key={offering.node}
                  icon={icons[offering.icon] ?? Cpu}
                  node={offering.node}
                  title={offering.title}
                  description={offering.description}
                  status={offering.status}
                  chips={offering.chips}
                  delay={(i % 2) * 0.12 + Math.floor(i / 2) * 0.1}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
