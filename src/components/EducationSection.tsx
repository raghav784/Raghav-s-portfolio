import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { educationData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ease = [0.22, 1, 0.36, 1] as const;

export function EducationSection() {
  return (
    <section id="education" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic Foundation."
          subtitle="Combining rigorous financial operations training with postgraduate strategic management."
        />

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease }}
              className="glass-panel glass-panel-hover relative flex flex-col justify-between rounded-2xl p-7 sm:p-9"
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#4F8EF7] uppercase">
                    <GraduationCap className="h-4 w-4" />
                    {edu.degreeTag}
                  </span>
                  <span className="rounded-full border border-white/12 bg-[#0B0D12] px-3 py-1 font-mono text-[11px] text-[#C5CBD6]">
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-[#F4F5F7]">
                  {edu.institution}
                </h3>
                <p className="mt-2 text-base font-medium text-[#C5CBD6]">
                  {edu.program}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8B93A1]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#4F8EF7]" />
                    {edu.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-[#4F8EF7]" />
                    {edu.timeline}
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[#6E7685] uppercase">
                  Primary Areas of Study
                </div>
                <ul className="space-y-2">
                  {edu.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#9DA3AE]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#4F8EF7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
