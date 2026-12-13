import { motion } from 'framer-motion';
import { Briefcase, MapPin, Layers, ArrowRight, Award } from 'lucide-react';
import { experienceData, leadershipAndCredentials } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ease = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Experience & Leadership"
          title="Commercial & Analytical Practice."
          subtitle="Measurable distribution analytics at Indra Sales paired with case competition and campus operations leadership."
        />

        <div className="relative">
          {/* Vertical architectural timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 hidden w-px bg-gradient-to-b from-[#4F8EF7]/60 via-white/15 to-transparent md:block"
          />

          <div className="space-y-10">
            {experienceData.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease }}
                className="relative md:pl-12"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-[7px] hidden h-3 w-3 rounded-full border-2 border-[#4F8EF7] bg-[#08090C] md:block"
                />

                <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
                  {/* Top Header Row */}
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-start">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#4F8EF7] uppercase">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5" />
                          {item.type}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-[1.75rem]">
                        {item.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-[#C5CBD6]">
                        <span className="font-medium">{item.company}</span>
                        <span className="text-sm text-[#8B93A1]">
                          ({item.companyContext})
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm text-[#8B93A1]">
                          <MapPin className="h-3.5 w-3.5 text-[#4F8EF7]" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="self-start rounded-full border border-white/12 bg-[#0B0D12] px-4 py-1.5 font-mono text-xs text-[#C5CBD6]">
                      {item.period}
                    </div>
                  </div>

                  {/* Verified Impact KPI Strip */}
                  <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-white/[0.08] bg-[#0A0C10] p-4"
                      >
                        <div className="font-mono text-xl font-semibold tracking-tight text-[#F4F5F7] tabular-nums">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-xs font-medium text-[#7AA8F9]">
                          {metric.label}
                        </div>
                        <div className="mt-1 text-[11px] leading-snug text-[#6E7685]">
                          {metric.context}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary + Core Responsibilities */}
                  <div className="mt-8 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[#9DA3AE] sm:text-base">
                        {item.summary}
                      </p>

                      <div className="mt-6">
                        <div className="mb-3 font-mono text-[11px] tracking-[0.15em] text-[#6E7685] uppercase">
                          Key Outcomes &amp; Mandates
                        </div>
                        <ul className="space-y-2.5">
                          {item.responsibilities.map((resp, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#E2E6ED]"
                            >
                              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#4F8EF7]" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Focus Areas Breakdown */}
                    <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
                      {item.focusAreas.map((area) => (
                        <div
                          key={area.label}
                          className="rounded-xl border border-white/[0.07] bg-[#0B0D12]/80 p-5 transition-colors hover:border-white/[0.14]"
                        >
                          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#C5CBD6]">
                            <Layers className="h-3.5 w-3.5 text-[#4F8EF7]" />
                            <span>{area.label}</span>
                          </div>
                          <p className="text-xs leading-relaxed text-[#8B93A1]">
                            {area.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Leadership, Case Conclave & Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.65, ease }}
              className="relative md:pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 left-[7px] hidden h-3 w-3 rounded-full border-2 border-[#C5CBD6]/60 bg-[#08090C] md:block"
              />
              <div className="grid gap-4 md:grid-cols-2">
                {leadershipAndCredentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="glass-panel glass-panel-hover rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] text-[#4F8EF7] uppercase">
                        <Award className="h-3.5 w-3.5" />
                        {cred.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E7685]">
                        {cred.period}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-semibold tracking-tight text-[#F4F5F7]">
                      {cred.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#8B93A1]">{cred.organization}</p>
                    <ul className="mt-4 space-y-2">
                      {cred.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#9DA3AE]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#4F8EF7]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
