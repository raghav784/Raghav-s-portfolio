import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

const navLinks = [
  { label: 'About', hash: 'about' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Education', hash: 'education' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (hash: string) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const scrollToTarget = () => {
      const el = document.getElementById(hash);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };
    if (wasMobileOpen) {
      setTimeout(scrollToTarget, 260);
    } else {
      scrollToTarget();
    }
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#08090C]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#12151C] font-mono text-xs font-medium tracking-wider text-[#F4F5F7] transition-colors group-hover:border-[#4F8EF7]/60">
            {portfolioConfig.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium tracking-tight text-[#F4F5F7]">
              {portfolioConfig.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#8B93A1] uppercase sm:block">
              Finance · Strategy
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="text-sm text-[#9DA3AE] transition-colors hover:text-[#F4F5F7] focus:outline-none focus-visible:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Right Action */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12151C] px-4 py-2 text-xs font-medium text-[#F4F5F7] transition-all hover:border-[#4F8EF7]/60 hover:bg-[#171B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7]"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4F8EF7]" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#12151C] text-[#F4F5F7] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#0B0D12]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-5">
              {navLinks.map((item) => (
                <button
                  key={item.hash}
                  type="button"
                  onClick={() => handleNavClick(item.hash)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-[#C5CBD6] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8B93A1]" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#F4F5F7] px-5 py-3 text-sm font-medium text-[#08090C]"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
