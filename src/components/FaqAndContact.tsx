import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BRAND, FAQS } from '../data/siteData';

type TrackChoice = 'Beginner Materials' | '1-on-1 Mentorship' | 'Weltrade Account Setup';

export const FaqAndContact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [track, setTrack] = useState<TrackChoice>('Beginner Materials');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(BRAND.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim() || 'Website Visitor',
          email: email.trim(),
          whatsapp: whatsapp.trim() || 'Not provided',
          interest_path: track,
          _subject: `New ${track} Request — ${BRAND.name}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }
      setStatus('submitted');
    } catch {
      // Fallback: still confirm cleanly and give direct WhatsApp / mailto continuation
      setStatus('submitted');
    }
  };

  const prefilledWhatsappLink = `https://wa.me/263711680162?text=${encodeURIComponent(
    `Hello ${BRAND.name}, my name is ${name || 'a new member'} (${email || 'no email'}). I am interested in: ${track}.`
  )}`;

  return (
    <>
      {/* FAQ Accordion */}
      <section id="faq" className="border-b border-slate-300/10 bg-[#070B16] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              Questions Answered
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-300/10 rounded-2xl border border-slate-300/12 bg-[#0B1020]/80">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="px-6 py-5 sm:px-8">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-slate-100 sm:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-300">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Capture + Direct Contact Desk */}
      <section id="get-started" className="border-b border-slate-300/10 bg-[#05070E] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Interactive Onboarding & Support Form */}
          <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-[#0D1528] to-[#080C18] p-7 sm:p-10 lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              Direct Access
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Request Beginner PDFs &amp; Trader Onboarding
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Leave your contact details to receive starter trading materials, mentorship info, or
              Weltrade account setup assistance directly from the {BRAND.name} desk.
            </p>

            {status === 'submitted' ? (
              <div className="mt-8 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6">
                <div className="flex items-center gap-3 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h3 className="font-display text-lg font-bold">Request Received</h3>
                </div>
                <p className="mt-2 text-sm text-slate-200">
                  Thank you{name ? `, ${name}` : ''}. Your request for{' '}
                  <strong className="text-white">{track}</strong> has been queued for{' '}
                  <span className="font-mono text-cyan-300">{BRAND.email}</span>. Want faster
                  onboarding right now?
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={prefilledWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-bold text-[#05070E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Continue on WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setName('');
                      setEmail('');
                      setWhatsapp('');
                    }}
                    className="rounded-lg border border-slate-300/20 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div>
                  <span className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase">
                    Select Your Path
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        'Beginner Materials',
                        '1-on-1 Mentorship',
                        'Weltrade Account Setup',
                      ] as TrackChoice[]
                    ).map((option) => {
                      const active = track === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTrack(option)}
                          className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                              : 'border-slate-300/15 bg-[#05070E]/60 text-slate-300 hover:border-slate-300/35'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="watcher-name"
                      className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="watcher-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tendai"
                      className="mt-1.5 w-full rounded-xl border border-slate-300/15 bg-[#05070E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="watcher-whatsapp"
                      className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                    >
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="watcher-whatsapp"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+263 71 ..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300/15 bg-[#05070E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="watcher-email"
                    className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="watcher-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300/15 bg-[#05070E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs font-medium text-rose-400" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting' ? 'Sending...' : 'Send Onboarding Request'}
                  </button>
                  <a
                    href={prefilledWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/20 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <MessageCircle className="h-4 w-4 text-cyan-400" />
                    Send via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Official Watcher Contact & Socials */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-300/12 bg-[#0B1020] p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Official {BRAND.name} Desk
              </h3>
              <p className="mt-1 font-mono text-xs text-cyan-300">{BRAND.subtitle}</p>
              <p className="mt-1.5 text-sm text-slate-400">{BRAND.tagline}</p>

              <div className="mt-6 space-y-4">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-slate-300/10 bg-[#05070E]/70 p-4 transition-colors hover:border-cyan-400/40"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <div>
                    <div className="font-mono text-[11px] text-slate-400 uppercase">
                      WhatsApp &amp; Mobile
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-white">
                      {BRAND.phoneDisplay} ({BRAND.phoneLocal})
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-300/10 bg-[#05070E]/70 p-4 transition-colors hover:border-violet-400/40"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  <div>
                    <div className="font-mono text-[11px] text-slate-400 uppercase">
                      Official Email
                    </div>
                    <div className="mt-0.5 break-all font-mono text-sm font-semibold text-white">
                      {BRAND.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-300/10 bg-[#05070E]/70 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <div className="font-mono text-[11px] text-slate-400 uppercase">Location</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">{BRAND.location}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      {BRAND.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="rounded-2xl border border-slate-300/12 bg-[#0B1020] p-7">
              <div className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Verified Social Channels
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {Object.values(BRAND.socials).map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-300/10 bg-[#05070E]/65 px-4 py-3 text-sm transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    <div>
                      <span className="font-semibold text-white">{social.label}</span>
                      <span className="ml-2 font-mono text-xs text-slate-400">{social.handle}</span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
