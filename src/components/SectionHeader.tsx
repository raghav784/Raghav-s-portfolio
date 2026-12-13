import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 flex flex-col gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#8B93A1] uppercase">
          <span className="text-[#4F8EF7]">{index}</span>
          <span className="h-px w-6 bg-white/15" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F5F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm leading-relaxed text-[#8B93A1] md:text-right">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
