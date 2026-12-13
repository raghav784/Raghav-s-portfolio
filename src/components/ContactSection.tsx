import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Download,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ResumeModal } from './ResumeModal';

const ease = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const { contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Strategy & Finance Opportunity');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API unavailable
      setCopied(false);
    }
  };

  const handleResumeAction = () => {
    if (contact.resumeUrl && contact.resumeUrl !== '#resume-preview') {
      const a = document.createElement('a');
      a.href = contact.resumeUrl;
      a.download = 'Raghav-Khandelwal-Resume.pdf';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setResumeOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `[${topic}] Message from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Connect"
          title={contact.heading}
          subtitle={contact.supportingText}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Direct Channels & Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.6, ease }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#8B93A1] uppercase">
                  Direct Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1 font-mono text-[11px] text-[#C5CBD6] transition-colors hover:border-[#4F8EF7]/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#4F8EF7]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 flex items-center gap-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:text-[#7AA8F9] sm:text-base"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#4F8EF7]" />
                <span className="break-all">{contact.email}</span>
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="mt-2.5 flex items-center gap-2.5 text-xs font-mono text-[#9DA3AE] transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#4F8EF7]" />
                <span>{contact.phone}</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover group flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12] text-[#C5CBD6] group-hover:border-[#4F8EF7]/50 group-hover:text-white">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#F4F5F7]">LinkedIn</div>
                    <div className="font-mono text-[11px] text-[#8B93A1]">
                      {contact.linkedinHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8B93A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F8EF7]" />
              </a>

              {contact.instagramProvided && contact.instagramUrl ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover group flex items-center justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12] text-[#C5CBD6] group-hover:border-[#4F8EF7]/50 group-hover:text-white">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#F4F5F7]">Instagram</div>
                      <div className="font-mono text-[11px] text-[#8B93A1]">
                        {contact.instagramHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8B93A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F8EF7]" />
                </a>
              ) : (
                <div className="glass-panel flex items-center justify-between rounded-2xl border-dashed border-white/12 p-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12] text-[#6E7685]">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#C5CBD6]">Instagram</div>
                      <div className="font-mono text-[11px] text-[#6E7685]">
                        {contact.instagramHandle}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#0B0D12] px-2.5 py-0.5 font-mono text-[10px] text-[#6E7685]">
                    Pending
                  </span>
                </div>
              )}
            </div>

            {/* Download Resume Button */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleResumeAction}
                className="group flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#F4F5F7] px-6 py-4 text-left text-[#08090C] transition-all hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7]"
              >
                <div>
                  <div className="text-sm font-semibold">Download Resume (PDF)</div>
                  <div className="text-xs text-[#3E4452]">
                    Raghav-Khandelwal-CV.pdf
                  </div>
                </div>
                <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="w-full text-center font-mono text-[11px] text-[#8B93A1] transition-colors hover:text-[#F4F5F7]"
              >
                Or open quick in-browser CV summary
              </button>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-start justify-center space-y-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4F8EF7]/40 bg-[#4F8EF7]/15 text-[#7AA8F9]">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#F4F5F7]">
                    Inquiry Prepared
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#9DA3AE]">
                    Thank you, {name}. Your message has been validated. Because this portfolio runs as a static site without a backend server, you can launch your email client below or send another note.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-5 py-2.5 text-xs font-medium text-[#08090C] hover:bg-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send via Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#C5CBD6] hover:border-white/30 hover:text-white"
                  >
                    Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#8B93A1] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#525866] focus:border-[#4F8EF7]/70 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#8B93A1] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@firm.com"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#525866] focus:border-[#4F8EF7]/70 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#8B93A1] uppercase"
                  >
                    Conversation Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm text-[#F4F5F7] focus:border-[#4F8EF7]/70 focus:outline-none"
                  >
                    <option value="Strategy & Finance Opportunity">
                      Strategy &amp; Finance Opportunity
                    </option>
                    <option value="Business Analytics Project">
                      Business Analytics Project
                    </option>
                    <option value="Internship / Full-Time Role">
                      Internship / Full-Time Role
                    </option>
                    <option value="General Networking">General Networking</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#8B93A1] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context on the role, project, or conversation..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#525866] focus:border-[#4F8EF7]/70 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#F87171]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-[#6E7685]">
                    Response time · Usually within 24h
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4F8EF7] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3B7DED] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
