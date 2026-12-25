"use client";

import { motion } from "framer-motion";
import { GitBranch, ArrowUpRight } from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";
import CodeTickerVertical from "@/components/CodeTickerVertical";
import DecodeText from "@/components/DecodeText";
import TerminalCard from "@/components/TerminalCard";
import ButtonLink from "@/components/ButtonLink";
import Tag from "@/components/Tag";
import StatusBadge from "@/components/StatusBadge";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { projects, projectStatusTone } from "@/data/projects";
import { GITHUB_URL } from "@/data/nav";

export default function GitHubRepoPanel() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section
      id="github"
      className="relative flex min-h-screen min-h-dvh flex-col justify-center border-t border-line py-24"
      aria-label="GitHub repositories"
    >
      <AnimatedGrid depthShift />
      <CodeTickerVertical className="right-0" />
      <CodeTickerVertical className="left-[6%]" reverse />
      {/* Narrower + centered than the other sections — deliberately leaves
          open margins left and right so the GPU (now well zoomed-out at
          this scroll stop) frames the terminal window instead of hiding
          behind it. */}
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
        <Reveal>
          <SectionLabel
            code="SEC.03 // SOURCE_CONTROL"
            title={<DecodeText text="Open Repositories. Real Systems." />}
            subtitle="PCS projects are built to be studied, forked, improved, and shown. Our GitHub is the technical portfolio of the organization."
            align="center"
            className="mb-0 md:mb-0"
          />
        </Reveal>

        {/* Repo Terminal Transition — the panel unmasks top-down like a terminal window opening */}
        <motion.div
          className="mt-12 text-left"
          initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.21, 0.65, 0.36, 1] }}
        >
          <TerminalCard label="uh-pcs@github:~$ ls repositories/ --featured">
            <ul className="divide-y divide-line">
              {featured.map((project) => {
                return (
                  <li
                    key={project.id}
                    className="flex flex-col gap-4 p-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <GitBranch
                          className="h-4 w-4 shrink-0 text-gpu"
                          aria-hidden
                        />
                        <h3 className="font-display text-base font-bold text-textPrimary sm:text-lg">
                          {project.name}
                        </h3>
                        <StatusBadge
                          label={project.status}
                          tone={projectStatusTone[project.status]}
                          pulse={project.status !== "Deployed"}
                        />
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-textSecondary">
                        {project.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <Tag key={tech} className="bg-black">
                            {tech}
                          </Tag>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-5 font-mono text-[11px] text-textMuted">
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-textPrimary transition-all hover:border-lineActive hover:text-mint"
                      >
                        View
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-4 sm:px-6">
              <p className="font-mono text-xs text-textSecondary">
                <span className="text-matrix">$</span> git clone
                uh-pcs/future-of-computing
                <span className="terminal-cursor text-gpu" aria-hidden />
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={GITHUB_URL} variant="subtle" size="sm">
                  View GitHub
                </ButtonLink>
                <ButtonLink href="/projects#submit" variant="secondary" size="sm">
                  Submit a Project
                </ButtonLink>
              </div>
            </div>
          </TerminalCard>
        </motion.div>
      </div>
    </section>
  );
}
