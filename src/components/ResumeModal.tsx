import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Printer, FileText } from 'lucide-react';
import {
  portfolioConfig,
  educationData,
  experienceData,
  skillCategories,
  projectsData,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0F14] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[#4F8EF7]" />
                <h3
                  id="resume-modal-title"
                  className="text-sm font-semibold text-[#F4F5F7]"
                >
                  Executive Profile &amp; Resume Summary
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-4 py-1.5 text-xs font-medium text-[#08090C] transition-colors hover:bg-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#9DA3AE] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-7 text-sm">
              <div className="border-b border-white/[0.08] pb-5">
                <h4 className="text-2xl font-semibold tracking-tight text-[#F4F5F7]">
                  {portfolioConfig.name}
                </h4>
                <p className="mt-1 font-mono text-xs tracking-wider text-[#4F8EF7] uppercase">
                  {portfolioConfig.positioning}
                </p>
                <p className="mt-2 text-xs text-[#8B93A1]">
                  {portfolioConfig.contact.location} · {portfolioConfig.contact.email} · {portfolioConfig.contact.phone}
                </p>
              </div>

              <div>
                <h5 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8B93A1] uppercase">
                  Education
                </h5>
                <div className="space-y-3">
                  {educationData.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-white/[0.06] bg-[#12151C] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="font-medium text-[#F4F5F7]">{edu.institution}</div>
                        <div className="text-xs text-[#9DA3AE]">{edu.program}</div>
                      </div>
                      <div className="font-mono text-xs text-[#C5CBD6]">{edu.timeline}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8B93A1] uppercase">
                  Experience
                </h5>
                {experienceData.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-xl border border-white/[0.06] bg-[#12151C] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-medium text-[#F4F5F7]">
                        {exp.role} — {exp.company}
                      </div>
                      <div className="font-mono text-xs text-[#8B93A1]">{exp.location}</div>
                    </div>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-[#9DA3AE]">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h5 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8B93A1] uppercase">
                  Case Studies
                </h5>
                <ul className="space-y-2 text-xs text-[#9DA3AE]">
                  {projectsData.map((p) => (
                    <li key={p.slug}>
                      <span className="font-medium text-[#E2E6ED]">{p.title}:</span> {p.focus}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8B93A1] uppercase">
                  Skills
                </h5>
                <div className="grid gap-3 sm:grid-cols-2">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-white/[0.06] bg-[#12151C] p-3.5"
                    >
                      <div className="text-xs font-medium text-[#E2E6ED]">{cat.title}</div>
                      <div className="mt-1.5 text-xs text-[#8B93A1]">
                        {cat.skills.map((s) => (s.note ? `${s.name} (${s.note})` : s.name)).join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08090C] p-4 text-xs text-[#8B93A1]">
                <span>Full CV attached: <code className="font-mono text-[#C5CBD6]">Raghav-Khandelwal-CV.pdf</code></span>
                <a
                  href={portfolioConfig.contact.resumeUrl}
                  download="Raghav-Khandelwal-CV.pdf"
                  className="rounded-full border border-white/15 bg-[#12151C] px-4 py-1.5 font-medium text-[#F4F5F7] hover:border-[#4F8EF7]/60"
                >
                  Download Original PDF
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
