import { motion } from 'framer-motion';

export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="bg-editorial-grid absolute inset-0 opacity-70" />

      {/* Muted top-right ambient slate/electric-blue radial illumination */}
      <div
        className="absolute -top-48 right-[-10%] h-[580px] w-[580px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(79, 142, 247, 0.28) 0%, rgba(197, 203, 214, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Subtle bottom-left silver vignette */}
      <div
        className="absolute bottom-[-15%] left-[-10%] h-[460px] w-[460px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(197, 203, 214, 0.2) 0%, transparent 70%)',
        }}
      />

      {/* Abstract analytical trajectory curves */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="curveSilver" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9DA3AE" stopOpacity="0" />
            <stop offset="35%" stopColor="#C5CBD6" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#4F8EF7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4F8EF7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="curveBlue" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4F8EF7" stopOpacity="0" />
            <stop offset="50%" stopColor="#4F8EF7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C5CBD6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Precision horizontal datum lines */}
        <line x1="0" y1="260" x2="1440" y2="260" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 8" />
        <line x1="0" y1="540" x2="1440" y2="540" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 8" />

        {/* Trajectory 1: Strategic compounding curve */}
        <motion.path
          d="M -40 690 C 260 665, 420 560, 680 480 C 920 406, 1120 300, 1480 185"
          stroke="url(#curveSilver)"
          strokeWidth="1.25"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Trajectory 2: Secondary analytical baseline */}
        <motion.path
          d="M -40 740 C 310 715, 510 645, 760 555 C 1010 465, 1210 385, 1480 285"
          stroke="url(#curveBlue)"
          strokeWidth="1"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Subtle node markers along trajectory */}
        <motion.circle
          cx="680"
          cy="480"
          r="3"
          fill="#4F8EF7"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        />
        <motion.circle
          cx="1095"
          cy="315"
          r="2.5"
          fill="#C5CBD6"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.75 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        />
      </svg>

      {/* Bottom fade into obsidian */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08090C] to-transparent" />
    </div>
  );
}
