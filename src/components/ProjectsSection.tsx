import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, LineChart, PieChart } from 'lucide-react';
import { projectsData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ease = [0.22, 1, 0.36, 1] as const;

const projectIcons = [BarChart3, LineChart, PieChart];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Projects & Case Studies."
          subtitle="Structured commercial, financial, and unit-economics investigations built around decision clarity."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projectsData.map((project, idx) => {
            const Icon = projectIcons[idx % projectIcons.length];
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease }}
                className="group glass-panel glass-panel-hover relative flex flex-col justify-between rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-[#4F8EF7]">
                      PROJECT {project.index}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0B0D12] text-[#C5CBD6] transition-colors group-hover:border-[#4F8EF7]/45 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Category */}
                  <div className="font-mono text-[11px] tracking-[0.12em] text-[#8B93A1] uppercase">
                    {project.category}
                  </div>

                  {/* Title */}
                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F4F5F7] transition-colors group-hover:text-white">
                    {project.title}
                  </h3>

                  {/* Focus */}
                  <p className="mt-3 text-sm leading-relaxed text-[#9DA3AE]">
                    {project.focus}
                  </p>

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-[#0B0D12]/80 px-2.5 py-1 font-mono text-[11px] text-[#9DA3AE]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex w-full items-center justify-between text-sm font-medium text-[#E2E6ED] transition-colors group-hover:text-[#7AA8F9] focus:outline-none focus-visible:underline"
                  >
                    <span>Explore Case Study</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-[#0B0D12] transition-all group-hover:border-[#4F8EF7]/60 group-hover:bg-[#4F8EF7]/15">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
