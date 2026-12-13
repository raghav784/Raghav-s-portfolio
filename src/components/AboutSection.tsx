import { motion } from 'framer-motion';
import { portfolioConfig } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={about.heading}
          subtitle="Bridging quantitative financial discipline with commercial clarity and strategic execution."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease }}
            className="lg:col-span-6"
          >
            <p className="text-xl leading-relaxed font-normal tracking-[-0.01em] text-[#E2E6ED] sm:text-[1.35rem]">
              {about.lead}
            </p>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#9DA3AE]">
              {about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Right 2x2 Strategic Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {about.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-[#4F8EF7]">
                      {pillar.code}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-[#F4F5F7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#8B93A1]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
