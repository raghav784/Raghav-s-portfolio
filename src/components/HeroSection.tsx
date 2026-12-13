import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { AmbientGrid } from './AmbientGrid';

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-28"
    >
      <AmbientGrid />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Brand Positioning */}
          <div className="lg:col-span-7">
            {/* Top Status & Positioning Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-7 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#12151C]/90 px-3.5 py-1.5 text-xs font-medium text-[#E2E6ED]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4F8EF7] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4F8EF7]" />
                </span>
                {portfolioConfig.availability}
              </span>

              <span className="font-mono text-xs tracking-[0.14em] text-[#8B93A1] uppercase">
                {portfolioConfig.positioning}
              </span>
            </motion.div>

            {/* Prominent Name Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease }}
              className="mb-4"
            >
              <p className="text-lg font-medium tracking-[-0.01em] text-[#C5CBD6] sm:text-xl">
                {portfolioConfig.name}
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease }}
              className="text-4xl font-semibold tracking-[-0.035em] text-[#F4F5F7] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              Turning Financial Insights Into{' '}
              <span className="font-serif font-normal italic text-[#C5CBD6]">
                Strategic Decisions.
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9DA3AE] sm:text-lg"
            >
              {portfolioConfig.hero.supportingText}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F5F7] px-6 py-3.5 text-sm font-medium text-[#08090C] transition-all hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7]"
              >
                <span>{portfolioConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12151C]/80 px-6 py-3.5 text-sm font-medium text-[#F4F5F7] backdrop-blur-md transition-all hover:border-[#4F8EF7]/60 hover:bg-[#171B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7]"
              >
                <span>{portfolioConfig.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#8B93A1] transition-colors group-hover:text-[#4F8EF7]" />
              </button>
            </motion.div>

            {/* Subtle Academic & Practice Anchor Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-3"
            >
              <div>
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#6E7685] uppercase">
                  Postgraduate
                </div>
                <div className="mt-1 text-sm font-medium text-[#E2E6ED]">
                  Masters&apos; Union
                </div>
                <div className="text-xs text-[#8B93A1]">PGP Strategic Mgmt &apos;27</div>
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#6E7685] uppercase">
                  Undergraduate
                </div>
                <div className="mt-1 text-sm font-medium text-[#E2E6ED]">
                  JECRC University
                </div>
                <div className="text-xs text-[#8B93A1]">BBA Global Finance &apos;26</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#6E7685] uppercase">
                  Field Practice
                </div>
                <div className="mt-1 text-sm font-medium text-[#E2E6ED]">
                  Indra Sales
                </div>
                <div className="text-xs text-[#8B93A1]">Business Analyst Intern</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-md">
              {/* Outer hairline architectural frame */}
              <div className="glass-panel relative overflow-hidden rounded-2xl p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D12]">
                  {portfolioConfig.hero.portraitImageUrl ? (
                    <div className="relative h-full w-full">
                      <img
                        src={portfolioConfig.hero.portraitImageUrl}
                        alt={portfolioConfig.hero.portraitAlt}
                        className="h-full w-full object-cover object-top contrast-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/45 to-transparent"
                      />
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between border-t border-white/15 pt-3">
                        <div>
                          <div className="text-sm font-medium text-[#F4F5F7]">
                            {portfolioConfig.name}
                          </div>
                          <div className="font-mono text-[10px] tracking-wider text-[#C5CBD6] uppercase">
                            Gurgaon · Jaipur
                          </div>
                        </div>
                        <span className="rounded-full border border-[#4F8EF7]/40 bg-[#08090C]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#7AA8F9] backdrop-blur-md">
                          PGP &apos;27
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* Executive Portrait Placeholder */
                    <div className="relative flex h-full w-full flex-col justify-between p-6">
                      {/* Subtle architectural radar/grid motif */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 50% 38%, rgba(79, 142, 247, 0.16), transparent 58%)',
                        }}
                      />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 400"
                        className="absolute inset-0 h-full w-full opacity-20"
                        fill="none"
                      >
                        <circle
                          cx="160"
                          cy="152"
                          r="74"
                          stroke="rgba(197,203,214,0.35)"
                          strokeDasharray="3 5"
                        />
                        <circle
                          cx="160"
                          cy="152"
                          r="116"
                          stroke="rgba(255,255,255,0.12)"
                        />
                        <line
                          x1="160"
                          y1="24"
                          x2="160"
                          y2="376"
                          stroke="rgba(255,255,255,0.06)"
                        />
                        <line
                          x1="24"
                          y1="152"
                          x2="296"
                          y2="152"
                          stroke="rgba(255,255,255,0.06)"
                        />
                      </svg>

                      {/* Top metadata bar */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#8B93A1] uppercase">
                          PORTRAIT // 01
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#12151C]/90 px-2 py-0.5 font-mono text-[10px] text-[#C5CBD6]">
                          <Sparkles className="h-2.5 w-2.5 text-[#4F8EF7]" />
                          IND
                        </span>
                      </div>

                      {/* Center Monogram Emblem */}
                      <div className="relative z-10 my-auto flex flex-col items-center text-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-[#12151C]/90 shadow-inner">
                          <span className="font-serif text-4xl tracking-tight text-[#F4F5F7]">
                            {portfolioConfig.monogram}
                          </span>
                        </div>
                        <p className="mt-5 text-xs font-medium tracking-wide text-[#C5CBD6]">
                          Portrait Photograph Placeholder
                        </p>
                        <p className="mt-1.5 max-w-[210px] text-[11px] leading-relaxed text-[#6E7685]">
                          Replace <code className="font-mono text-[#9DA3AE]">portraitImageUrl</code> in{' '}
                          <code className="font-mono text-[#9DA3AE]">portfolio.ts</code> with your headshot.
                        </p>
                      </div>

                      {/* Bottom editorial caption */}
                      <div className="relative z-10 flex items-end justify-between border-t border-white/[0.08] pt-4">
                        <div>
                          <div className="text-sm font-medium text-[#F4F5F7]">
                            {portfolioConfig.name}
                          </div>
                          <div className="font-mono text-[10px] tracking-wider text-[#8B93A1] uppercase">
                            Jaipur · Gurgaon
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#4F8EF7]">FY 2026–27</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Subtle corner accent frame glow */}
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-4 -z-10 h-32 w-32 rounded-full bg-[#4F8EF7]/15 blur-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
