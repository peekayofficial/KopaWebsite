import React, { useState } from 'react';
import {
  AlertCircle,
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

type TrackChoice =
  | 'Beginner Materials'
  | '1-on-1 Mentorship'
  | 'Weltrade Account Setup'
  | 'General Inquiry';

export const FaqAndContact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [track, setTrack] = useState<TrackChoice>('Beginner Materials');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'submitted' | 'queued_unconfigured' | 'error'
  >('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (trimmedName.length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }
    if (trimmedMessage.length < 5) {
      setStatus('error');
      setErrorMsg('Please write your message (at least 5 characters).');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(BRAND.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          whatsapp: whatsapp.trim() || 'Not provided',
          topic: track,
          message: trimmedMessage,
          _gotcha: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 503 && data?.code === 'MAIL_NOT_CONFIGURED') {
        setStatus('queued_unconfigured');
        setErrorMsg(
          data.error ||
            'Your message was logged by the server, but live SMTP mail delivery is not configured yet.'
        );
        return;
      }

      if (!res.ok || !data?.ok || !data?.delivered) {
        setStatus('error');
        setErrorMsg(
          data?.error || 'Could not send your message right now. Please try email or WhatsApp below.'
        );
        return;
      }

      setStatus('submitted');
    } catch {
      setStatus('error');
      setErrorMsg(
        `Unable to reach the mail backend right now. You can send directly to ${BRAND.email} or WhatsApp below.`
      );
    }
  };

  const prefilledWhatsappLink = `https://wa.me/263711680162?text=${encodeURIComponent(
    `Hello ${BRAND.name}, my name is ${name || 'a visitor'} (${email || 'no email'}). Topic: ${track}.${
      message.trim() ? ` Message: ${message.trim()}` : ''
    }`
  )}`;

  const prefilledMailtoLink = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[${BRAND.name}] ${track} — from ${name.trim() || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim() || 'Website Visitor'}\nEmail: ${email.trim()}\nWhatsApp: ${whatsapp.trim() || 'Not provided'}\nTopic: ${track}\n\nMessage:\n${message.trim()}`
  )}`;

  const resetForm = () => {
    setStatus('idle');
    setErrorMsg('');
    setName('');
    setEmail('');
    setWhatsapp('');
    setMessage('');
    setHoneypot('');
  };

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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                Direct Access
              </p>
              <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200">
                To: {BRAND.email}
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Send a Message &amp; Request Onboarding
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Send a message directly to{' '}
              <span className="font-mono text-cyan-300">{BRAND.email}</span> for starter PDFs,
              mentorship info, or Weltrade account assistance from the {BRAND.name} desk.
            </p>

            {status === 'submitted' ? (
              <div className="mt-8 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6">
                <div className="flex items-center gap-3 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h3 className="font-display text-lg font-bold">Message Sent Successfully</h3>
                </div>
                <p className="mt-2 text-sm text-slate-200">
                  Thank you, <strong className="text-white">{name}</strong>. Your message regarding{' '}
                  <strong className="text-white">{track}</strong> has been delivered to{' '}
                  <span className="font-mono text-cyan-300">{BRAND.email}</span>.
                </p>
                <div className="mt-4 rounded-lg border border-slate-300/15 bg-[#05070E]/70 p-3.5 text-xs text-slate-300">
                  <span className="block font-mono text-[10px] text-slate-400 uppercase">
                    Your Message
                  </span>
                  <p className="mt-1 whitespace-pre-wrap text-slate-200">{message}</p>
                </div>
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
                    onClick={resetForm}
                    className="rounded-lg border border-slate-300/20 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : status === 'queued_unconfigured' ? (
              <div className="mt-8 rounded-xl border border-amber-400/35 bg-amber-500/10 p-6">
                <div className="flex items-center gap-3 text-amber-300">
                  <AlertCircle className="h-6 w-6 shrink-0" />
                  <h3 className="font-display text-lg font-bold">
                    Message Saved — Live Email Awaiting Server SMTP Key
                  </h3>
                </div>
                <p className="mt-2 text-sm text-slate-200">{errorMsg}</p>
                <p className="mt-2 text-xs text-slate-300">
                  You can immediately send this exact message to{' '}
                  <span className="font-mono text-cyan-300">{BRAND.email}</span> using your email
                  app or WhatsApp below:
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={prefilledMailtoLink}
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-bold text-[#05070E]"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Email App
                  </a>
                  <a
                    href={prefilledWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200"
                  >
                    <MessageCircle className="h-4 w-4 text-cyan-400" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-slate-300/20 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                {/* Honeypot anti-bot field */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <span className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase">
                    Select Topic
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {(
                      [
                        'Beginner Materials',
                        '1-on-1 Mentorship',
                        'Weltrade Account Setup',
                        'General Inquiry',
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
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="watcher-name"
                      type="text"
                      required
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

                <div>
                  <label
                    htmlFor="watcher-message"
                    className="block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                  >
                    Your Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="watcher-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Write your message to ${BRAND.email}...`}
                    className="mt-1.5 w-full resize-y rounded-xl border border-slate-300/15 bg-[#05070E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs font-medium text-rose-400" role="alert">
                    {errorMsg}{' '}
                    <a
                      href={prefilledMailtoLink}
                      className="text-cyan-300 underline underline-offset-2"
                    >
                      Email directly
                    </a>
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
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
