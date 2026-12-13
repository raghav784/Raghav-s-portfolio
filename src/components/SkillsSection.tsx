import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ease = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Capabilities"
          title="Skills & Expertise."
          subtitle="Structured across financial analysis, strategic thinking, analytical tools, and leadership execution."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease }}
              className="glass-panel glass-panel-hover rounded-2xl p-7 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#4F8EF7]">
                    {cat.code}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#F4F5F7]">
                    {cat.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#6E7685] tabular-nums">
                  {String(cat.skills.length).padStart(2, '0')} ITEMS
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#8B93A1]">
                {cat.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#0B0D12]/90 px-3.5 py-2 text-sm text-[#E2E6ED] transition-colors hover:border-[#4F8EF7]/40 hover:text-white"
                  >
                    <span>{skill.name}</span>
                    {skill.note && (
                      <span className="rounded bg-[#4F8EF7]/15 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-[#7AA8F9]">
                        {skill.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
