'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Sparkles,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { candidate } from '@/data/candidate';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const mailtoUrl = `mailto:${candidate.email}?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${formData.subject}`
      )}&body=${encodeURIComponent(
        `Hi Shreya,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      window.open(mailtoUrl, '_blank');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Failed to initiate email client. Please send your message directly to shreyatripathi051104@gmail.com.');
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 relative border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">Shreya Tripathi</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            Open to software engineering internships, Java developer roles, backend, and full-stack positions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Contact Information (Without Phone) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Direct Channels</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Feel free to reach out via email or LinkedIn. I am actively reviewing messages and open to technical discussions.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <a
                  href={`mailto:${candidate.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-all hover:-translate-y-0.5 hover:border-violet-400 group shadow-xs"
                >
                  <div className="p-2.5 rounded-lg bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Email Address</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {candidate.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                  <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Location</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold">
                      {candidate.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                  <div className="p-2.5 rounded-lg bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Response Time</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold">
                      Within 24 Hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block font-bold">
                  Verified Profiles:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={candidate.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-violet-400 group"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-violet-500" />
                  </a>

                  <a
                    href={candidate.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-violet-400 group"
                  >
                    <Github className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-violet-500" />
                  </a>
                </div>
              </div>

              {/* Resume Download Action */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={candidate.resumePath}
                  download="Shreya_Tripathi_Resume.pdf"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-md shadow-violet-600/20 transition-all hover:-translate-y-0.5 active:scale-95"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Send a Message</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Fill out the form below to reach out directly to Shreya&apos;s verified email inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Name <span className="text-violet-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Recruiter / Engineering Lead"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-slate-900 dark:text-white text-xs placeholder-slate-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Email <span className="text-violet-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. recruiter@company.com"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-slate-900 dark:text-white text-xs placeholder-slate-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject <span className="text-violet-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Developer / Java Developer Opportunity"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-slate-900 dark:text-white text-xs placeholder-slate-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Message <span className="text-violet-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please include position details, interview invitation, or query..."
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-slate-900 dark:text-white text-xs placeholder-slate-400 transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/40 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {status === 'success' && (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-300 space-y-0.5">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Email Client Prepared!</span>
                    </div>
                    <p className="text-[11px] pl-5 text-slate-600 dark:text-slate-300">
                      Your mail app opened with prefilled details directed to <strong className="text-slate-900 dark:text-white">{candidate.email}</strong>.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-md shadow-violet-600/20 hover:-translate-y-0.5 disabled:opacity-50 transition-all"
                >
                  {status === 'loading' ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Preparing Message...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Send className="w-3.5 h-3.5" />
                      Submit &amp; Open Email
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
