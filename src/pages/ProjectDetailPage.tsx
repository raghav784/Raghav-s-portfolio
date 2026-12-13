import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  FileSearch,
  Layers,
  Lightbulb,
  Target,
  Wrench,
} from 'lucide-react';
import { projectsData } from '../data/portfolio';
import { ProjectChart } from '../components/ProjectChart';

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center px-6 pt-28">
        <div className="glass-panel max-w-md rounded-2xl p-8 text-center">
          <div className="font-mono text-xs tracking-[0.16em] text-[#4F8EF7] uppercase">
            404 // Case Study Not Found
          </div>
          <h1 className="mt-3 text-2xl font-semibold text-[#F4F5F7]">
            This case study doesn&apos;t exist.
          </h1>
          <p className="mt-2 text-sm text-[#8B93A1]">
            Return to the portfolio overview to explore available case studies.
          </p>
          <Link
            to="/#projects"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-5 py-2.5 text-sm font-medium text-[#08090C]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </main>
    );
  }

  const prevProject =
    projectIndex > 0 ? projectsData[projectIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : projectsData[0];

  return (
    <main className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="mb-10"
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#12151C] px-4 py-2 text-xs font-medium text-[#C5CBD6] transition-colors hover:border-[#4F8EF7]/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Projects</span>
          </Link>
        </motion.div>

        {/* Case Study Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="border-b border-white/[0.08] pb-10"
        >
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
            <span className="text-[#4F8EF7]">CASE STUDY // {project.index}</span>
            <span className="h-px w-6 bg-white/15" />
            <span className="text-[#8B93A1]">{project.category}</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F5F7] sm:text-5xl lg:leading-[1.1]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#9DA3AE]">
            {project.shortSubtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-[#12151C] px-3.5 py-1 font-mono text-xs text-[#C5CBD6]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.header>

        {/* Main Content + Sticky Sidebar */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Primary Analytical Memo */}
          <div className="space-y-12 lg:col-span-8">
            {/* Overview */}
            <motion.section
              id="overview"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <FileSearch className="h-4 w-4" />
                <span>01 · Project Overview</span>
              </div>
              <p className="text-base leading-relaxed text-[#E2E6ED]">
                {project.overview}
              </p>
            </motion.section>

            {/* Business Problem */}
            <motion.section
              id="problem"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-3 flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <Target className="h-4 w-4" />
                <span>02 · Business Problem</span>
              </div>
              <p className="text-base leading-relaxed text-[#C5CBD6]">
                {project.businessProblem}
              </p>
            </motion.section>

            {/* Analytical Approach */}
            <motion.section
              id="approach"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <Compass className="h-4 w-4" />
                <span>03 · Analytical Approach</span>
              </div>
              <div className="space-y-3">
                {project.analyticalApproach.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#0D0F14] p-4 sm:p-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/12 bg-[#12151C] font-mono text-xs text-[#4F8EF7]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-relaxed text-[#C5CBD6] sm:text-base">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Visual Data Representation */}
            <motion.section
              id="visuals"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <Layers className="h-4 w-4" />
                <span>04 · Visual Analytics &amp; Diagnostic Framework</span>
              </div>

              <ProjectChart chart={project.chart} />

              {/* Diagnostic Matrix */}
              <div className="glass-panel overflow-hidden rounded-2xl">
                <div className="border-b border-white/[0.08] px-6 py-4">
                  <h3 className="text-base font-semibold text-[#F4F5F7]">
                    {project.secondaryVisual.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8B93A1]">
                    {project.secondaryVisual.subtitle}
                  </p>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {project.secondaryVisual.rows.map((row) => (
                    <div
                      key={row.dimension}
                      className="grid gap-2 px-6 py-4 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="text-sm font-medium text-[#F4F5F7] sm:col-span-3">
                        {row.dimension}
                      </div>
                      <div className="font-mono text-xs text-[#7AA8F9] sm:col-span-4">
                        {row.metricLabel}
                      </div>
                      <div className="text-xs leading-relaxed text-[#9DA3AE] sm:col-span-5">
                        {row.interpretation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Key Findings */}
            <motion.section
              id="findings"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <Lightbulb className="h-4 w-4" />
                <span>05 · Key Findings</span>
              </div>
              <div className="grid gap-4">
                {project.keyFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/[0.08] bg-[#10131A] p-5 sm:p-6"
                  >
                    <h3 className="text-base font-semibold text-[#F4F5F7]">
                      {finding.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9DA3AE]">
                      {finding.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Strategic Recommendations */}
            <motion.section
              id="recommendations"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-[#4F8EF7] uppercase">
                <ArrowRight className="h-4 w-4" />
                <span>06 · Strategic Recommendations</span>
              </div>
              <div className="space-y-4">
                {project.strategicRecommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="glass-panel rounded-xl p-6"
                  >
                    <span className="inline-block rounded-full border border-[#4F8EF7]/30 bg-[#4F8EF7]/10 px-3 py-0.5 font-mono text-[10px] tracking-wider text-[#7AA8F9] uppercase">
                      {rec.horizon}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-[#F4F5F7]">
                      {rec.action}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9DA3AE]">
                      {rec.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Metadata Card */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="font-mono text-[11px] tracking-[0.15em] text-[#8B93A1] uppercase">
                  Case Brief
                </div>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="border-b border-white/[0.06] pb-3">
                    <dt className="text-xs text-[#6E7685]">Domain</dt>
                    <dd className="mt-1 font-medium text-[#E2E6ED]">
                      {project.contextType}
                    </dd>
                  </div>
                  <div className="border-b border-white/[0.06] pb-3">
                    <dt className="text-xs text-[#6E7685]">Format</dt>
                    <dd className="mt-1 font-medium text-[#E2E6ED]">
                      {project.timeframe}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6E7685]">Core Focus</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#9DA3AE]">
                      {project.focus}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Tools & Methodologies */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[#8B93A1] uppercase">
                  <Wrench className="h-3.5 w-3.5 text-[#4F8EF7]" />
                  <span>Tools &amp; Methodologies</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {project.toolsAndMethodologies.map((tool) => (
                    <li
                      key={tool}
                      className="flex items-start gap-2.5 text-sm text-[#C5CBD6]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4F8EF7]" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Section Navigation */}
              <nav
                aria-label="Case Study Sections"
                className="glass-panel hidden rounded-2xl p-6 lg:block"
              >
                <div className="font-mono text-[11px] tracking-[0.15em] text-[#8B93A1] uppercase">
                  On This Page
                </div>
                <ul className="mt-4 space-y-2 text-xs text-[#9DA3AE]">
                  {[
                    { id: 'overview', label: '01 · Project Overview' },
                    { id: 'problem', label: '02 · Business Problem' },
                    { id: 'approach', label: '03 · Analytical Approach' },
                    { id: 'visuals', label: '04 · Visual Analytics' },
                    { id: 'findings', label: '05 · Key Findings' },
                    { id: 'recommendations', label: '06 · Strategic Recommendations' },
                  ].map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-md px-2 py-1.5 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>

        {/* Bottom Prev / Next Case Study Navigation */}
        <div className="mt-20 grid gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="glass-panel glass-panel-hover group rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#8B93A1] uppercase">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Previous Case Study</span>
            </div>
            <div className="mt-2 text-lg font-semibold text-[#F4F5F7] group-hover:text-[#7AA8F9]">
              {prevProject.title}
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="glass-panel glass-panel-hover group rounded-2xl p-6 sm:text-right"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#8B93A1] uppercase sm:justify-end">
              <span>Next Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="mt-2 text-lg font-semibold text-[#F4F5F7] group-hover:text-[#7AA8F9]">
              {nextProject.title}
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
