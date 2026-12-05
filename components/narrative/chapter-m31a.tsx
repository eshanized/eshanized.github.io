'use client';

import { Reveal } from '@/components/motion/reveal';
import { flagshipProjects, statusLabels, statusColors } from '@/content/projects';
import {
  ArrowRight,
  ExternalLink,
  GitBranch,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';

const m31a = flagshipProjects.find((project) => project.id === 'm31a')!;

const capabilities = [
  {
    number: '01',
    title: 'Repository-aware workflows',
    body: 'Explore code, inspect Git state, propose patch-based edits, and run shell commands through an approval-aware terminal workflow.',
    icon: Terminal,
  },
  {
    number: '02',
    title: 'M31A Impact',
    body: 'Build a local dependency graph from supported TypeScript, JavaScript, JSON manifest, and Python inputs to inspect references and likely change impact.',
    icon: GitBranch,
  },
  {
    number: '03',
    title: 'Controlled execution',
    body: 'Workspace trust, configurable approval modes, policy rules, and optional container or OS-level sandboxing make execution boundaries explicit.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Extensible automation',
    body: 'Connect MCP servers, Agent Skills, and lifecycle hooks; use Git worktrees and headless JSON or streaming-JSON output in scripted workflows.',
    icon: Workflow,
  },
];

const officialWebsite = m31a.links.find((link) => link.label === 'Official website');
const repository = m31a.links.find((link) => link.label === 'Repository');

export function ChapterM31A() {
  return (
    <section
      id="m31a"
      className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 py-24 border-t border-hairline bg-background-elevated/30"
      aria-labelledby="m31a-heading"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        <div>
          <Reveal>
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-coral-500" aria-hidden="true" />
                <span className="chapter-label">04 — M31A · Terminal AI coding agent</span>
              </div>
              <span className={`font-mono text-xs ${statusColors[m31a.status]}`}>
                {statusLabels[m31a.status]}
              </span>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <h2
                  id="m31a-heading"
                  className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
                >
                  Coding workflows in the terminal.
                  <br />
                  <span className="text-gradient-coral">Execution stays controlled.</span>
                </h2>
              </Reveal>

              <Reveal delay={1}>
                <p className="text-lg text-foreground-muted leading-relaxed text-pretty">
                  {m31a.description}
                </p>
              </Reveal>

              <div className="space-y-5">
                {m31a.narrative.map((paragraph, i) => (
                  <Reveal key={i} delay={((i + 1) % 4) as 0 | 1 | 2 | 3}>
                    <p className="text-base text-foreground-muted/80 leading-relaxed text-pretty">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={2}>
                <div className="flex flex-wrap gap-2 pt-4">
                  {m31a.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-1 text-xs font-mono text-foreground-muted border border-border rounded-md bg-secondary/50"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={3}>
                <div className="flex flex-wrap gap-6 pt-4">
                  {m31a.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-coral-400 hover:text-coral-300 transition-colors font-medium"
                    >
                      {link.label}
                      <ExternalLink
                        className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={1}>
                <div className="border border-border/60 rounded-xl bg-card p-5 md:p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-coral-400 font-semibold">
                    Capabilities in the current release
                  </p>
                  <div className="mt-5 space-y-5">
                    {capabilities.map(({ number, title, body, icon: Icon }) => (
                      <div key={number} className="flex gap-3">
                        <div className="w-9 h-9 shrink-0 rounded-lg border border-border bg-secondary/50 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-coral-400" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-coral-500/70">{number}</span>
                            <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
                          </div>
                          <p className="mt-1 text-xs text-foreground-muted leading-relaxed">{body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div className="border border-border/60 rounded-xl bg-background-elevated p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-foreground-subtle">
                    Project
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-foreground">
                    Open source · MIT License
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                    Built with TypeScript for Node.js 20 and newer. The interactive terminal interface uses React and Ink.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal delay={3}>
          <div className="pt-8 border-t border-hairline flex flex-wrap items-center gap-6">
            {officialWebsite && (
              <a
                href={officialWebsite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-foreground-muted hover:text-coral-400 transition-colors"
              >
                <span className="font-display text-lg">Visit the official M31A website</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </a>
            )}
            {repository && (
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-foreground-subtle hover:text-coral-400 transition-colors"
              >
                Source repository ↗
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
