"use client";

import { motion } from "framer-motion";
import { liveTools, saastoolzUrl, toolUrl } from "@/data/saastoolz";
import { RevealGroup, revealItem } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function SaaSToolzTools() {
  return (
    <section id="free-tools" className="relative pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-3 flex items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <h2 className="inline-flex items-center gap-2 text-center text-xs font-medium uppercase tracking-widest text-accent">
            <Icon name="globe" className="h-4 w-4 shrink-0" />
            Useful Free Tools on SaaSToolz
          </h2>
          <span className="h-px flex-1 bg-border" />
        </div>

        <p className="mb-6 text-center text-xs text-muted-foreground">
          Free browser-based utilities I built and run — no signup required.{" "}
          <a
            href={saastoolzUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            Explore all tools
            <Icon name="external-link" className="h-3 w-3" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>

        <RevealGroup className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" stagger={0.05}>
          {liveTools.map((tool) => (
            <motion.div key={tool.slug} variants={revealItem} className="h-full">
              <a
                href={toolUrl(tool.slug)}
                target="_blank"
                rel="noopener"
                className="group flex h-full cursor-pointer flex-col rounded-xl border border-card-border bg-card p-4 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                <span className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                    <Icon name={tool.icon} className="h-5 w-5" />
                  </span>
                  <Icon
                    name="arrow-up-right"
                    className="h-4 w-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </span>
                <span className="mt-3 text-sm font-semibold text-foreground">{tool.name}</span>
                <span className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {tool.description}
                </span>
                <span className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-[11px] font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Open live tool
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
