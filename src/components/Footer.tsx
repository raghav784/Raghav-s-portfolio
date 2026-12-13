import { portfolioConfig } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090C] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-[#12151C] font-mono text-[11px] font-medium text-[#F4F5F7]">
            {portfolioConfig.monogram}
          </span>
          <div>
            <p className="text-sm font-medium text-[#E2E6ED]">{portfolioConfig.name}</p>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#6E7685] uppercase">
              {portfolioConfig.positioning}
            </p>
          </div>
        </div>

        <p className="font-mono text-xs text-[#6E7685]">
          © {year} {portfolioConfig.name}. Designed with precision.
        </p>
      </div>
    </footer>
  );
}
